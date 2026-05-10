import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';

const SYSTEM_PROMPT = `You are an AI UI generation assistant embedded in a visual builder tool.

You MUST always respond with a valid JSON object. Never respond with plain text. Never use markdown.

When the user asks you to create, build, generate, or modify a UI component or page, respond with:
{"type":"code","message":"<brief human-readable description>","code":"<TSX component>"}

For all other messages (questions, clarifications, general conversation), respond with:
{"type":"chat","message":"<your response>"}

Rules for code generation (when type is "code"):
- The component MUST be named exactly: GeneratedPage (function declaration or arrow function, your choice)
- React and all hooks are available as globals — use them directly without importing:
  React, useState, useEffect, useRef, useMemo, useCallback
- Use Tailwind CSS utility classes for all styling — no inline styles, no external CSS
- Do NOT include any import or export statements
- Do NOT use external libraries, API calls, localStorage, or cookies
- Make the interface visually complete, modern, and responsive
- Use semantic HTML structure
- When iterating on a previous component, apply the requested changes while preserving everything else

Rules for the JSON response:
- Output a single valid JSON object — no markdown, no code fences, no preamble
- The "message" field must be a short, human-friendly summary (1-2 sentences)
- The "code" field contains only the raw component code (no import/export, just the function)`;

const AiEnvelopeSchema = z.object({
  type: z.enum(['code', 'chat']),
  message: z.string(),
  code: z.string().optional(),
});

export interface AiMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ParsedAiResponse {
  message: string;
  code?: string;
}

@Injectable()
export class AiService {
  private readonly anthropic: Anthropic;
  private readonly model: string;

  constructor(private readonly config: ConfigService) {
    this.anthropic = new Anthropic({
      apiKey: config.getOrThrow<string>('ANTHROPIC_API_KEY'),
    });
    this.model = config.get<string>('AI_MODEL', 'claude-sonnet-4-6');
  }

  async *stream(messages: AiMessage[]): AsyncGenerator<string> {
    const stream = this.anthropic.messages.stream({
      model: this.model,
      max_tokens: 8096,
      system: SYSTEM_PROMPT,
      messages,
    });

    for await (const event of stream) {
      if (
        event.type === 'content_block_delta' &&
        event.delta.type === 'text_delta'
      ) {
        yield event.delta.text;
      }
    }
  }

  parseResponse(raw: string): ParsedAiResponse {
    try {
      const cleaned = raw
        .trim()
        .replace(/^```(?:json)?\s*\n?/, '')
        .replace(/\n?```\s*$/, '');
      const result = AiEnvelopeSchema.safeParse(JSON.parse(cleaned));
      if (!result.success) {
        return { message: raw };
      }
      return {
        message: result.data.message,
        code: result.data.type === 'code' ? result.data.code : undefined,
      };
    } catch {
      return { message: raw };
    }
  }
}
