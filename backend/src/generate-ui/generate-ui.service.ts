import { Injectable, MessageEvent, NotFoundException } from '@nestjs/common';
import { Observable, Subject } from 'rxjs';
import { AiMessage, AiService } from '../ai/ai.service';
import { ConversationRepository } from './conversation.repository';
import { GenerateUiDto, IterateDto } from './dto/generate-ui.dto';

interface SseBuffer {
  chunks: string[];
  done: boolean;
  error?: string;
  subject: Subject<string>;
}

@Injectable()
export class GenerateUiService {
  private readonly sseBuffers = new Map<string, SseBuffer>();

  constructor(
    private readonly ai: AiService,
    private readonly repo: ConversationRepository,
  ) {}

  async create(dto: GenerateUiDto): Promise<{ id: string }> {
    const conversation = await this.repo.createConversation(dto.prompt);
    await this.repo.addMessage(conversation.id, 'user', dto.prompt);

    void this.startStream(
      conversation.id,
      [{ role: 'user', content: dto.prompt }],
      dto.provider,
      dto.model,
    );

    return { id: conversation.id };
  }

  async iterate(id: string, dto: IterateDto): Promise<{ id: string }> {
    const conversation = await this.repo.getConversationWithMessages(id);
    if (!conversation) throw new NotFoundException(`Conversation ${id} not found`);

    await this.repo.addMessage(id, 'user', dto.message);

    const allMessages = await this.repo.getMessagesByConversation(id);
    const aiMessages: AiMessage[] = allMessages.map((msg) => ({
      role: msg.role,
      content:
        msg.role === 'assistant'
          ? JSON.stringify({
              type: msg.generatedCode ? 'code' : 'chat',
              message: msg.content,
              ...(msg.generatedCode ? { code: msg.generatedCode } : {}),
            })
          : msg.content,
    }));

    void this.startStream(id, aiMessages, dto.provider, dto.model);

    return { id };
  }

  getStream(id: string): Observable<MessageEvent> {
    return new Observable((subscriber) => {
      const buffer = this.sseBuffers.get(id);

      if (!buffer) {
        subscriber.next({ data: { type: 'error', message: 'Stream not found' } });
        subscriber.complete();
        return;
      }

      for (const chunk of buffer.chunks) {
        subscriber.next({ data: { type: 'chunk', content: chunk } });
      }

      if (buffer.error) {
        subscriber.next({ data: { type: 'error', message: buffer.error } });
        subscriber.complete();
        return;
      }

      if (buffer.done) {
        subscriber.next({ data: { type: 'done' } });
        subscriber.complete();
        return;
      }

      const sub = buffer.subject.subscribe({
        next: (chunk) =>
          subscriber.next({ data: { type: 'chunk', content: chunk } }),
        error: (err: Error) => {
          subscriber.next({ data: { type: 'error', message: err.message } });
          subscriber.complete();
        },
        complete: () => {
          subscriber.next({ data: { type: 'done' } });
          subscriber.complete();
        },
      });

      return () => sub.unsubscribe();
    });
  }

  async listConversations() {
    return this.repo.listConversations();
  }

  async getShowcase() {
    return this.repo.getShowcaseItems();
  }

  getModels() {
    return [
      {
        provider: 'anthropic',
        label: 'Anthropic',
        models: [
          { id: 'claude-sonnet-4-6', label: 'Claude Sonnet 4.6' },
          { id: 'claude-opus-4-7', label: 'Claude Opus 4.7' },
          { id: 'claude-haiku-4-5-20251001', label: 'Claude Haiku 4.5' },
        ],
      },
      {
        provider: 'openai',
        label: 'OpenAI',
        models: [
          { id: 'gpt-4o', label: 'GPT-4o' },
          { id: 'gpt-4o-mini', label: 'GPT-4o mini' },
          { id: 'o3-mini', label: 'o3-mini' },
        ],
      },
      {
        provider: 'google',
        label: 'Google',
        models: [
          { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro' },
          { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash' },
          { id: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash' },
        ],
      },
    ];
  }

  async getConversation(id: string) {
    const conversation = await this.repo.getConversationWithMessages(id);
    if (!conversation) throw new NotFoundException(`Conversation ${id} not found`);
    return conversation;
  }

  private async startStream(
    conversationId: string,
    aiMessages: AiMessage[],
    provider?: string,
    model?: string,
  ): Promise<void> {
    const buffer: SseBuffer = {
      chunks: [],
      done: false,
      subject: new Subject<string>(),
    };
    this.sseBuffers.set(conversationId, buffer);

    try {
      let fullResponse = '';

      for await (const chunk of this.ai.stream(aiMessages, provider, model)) {
        fullResponse += chunk;
        buffer.chunks.push(chunk);
        buffer.subject.next(chunk);
      }

      const parsed = this.ai.parseResponse(fullResponse);
      await this.repo.addMessage(
        conversationId,
        'assistant',
        parsed.message,
        parsed.code,
      );

      buffer.done = true;
      buffer.subject.complete();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Generation failed';
      buffer.error = message;
      buffer.done = true;
      buffer.subject.error(new Error(message));
    }
  }
}
