import { Inject, Injectable } from '@nestjs/common';
import { asc, desc, eq } from 'drizzle-orm';
import { type DrizzleDB, DRIZZLE } from '../db/drizzle.module';
import { conversations, messages } from '../db/schema';

@Injectable()
export class ConversationRepository {
  constructor(@Inject(DRIZZLE) private readonly db: DrizzleDB) {}

  async createConversation(title: string) {
    const [row] = await this.db
      .insert(conversations)
      .values({ title: title.slice(0, 60) })
      .returning();
    return row;
  }

  async addMessage(
    conversationId: string,
    role: 'user' | 'assistant',
    content: string,
    generatedCode?: string,
  ) {
    const [row] = await this.db
      .insert(messages)
      .values({ conversationId, role, content, generatedCode })
      .returning();
    return row;
  }

  async getConversationWithMessages(id: string) {
    return this.db.query.conversations.findFirst({
      where: eq(conversations.id, id),
      with: { messages: { orderBy: [asc(messages.createdAt)] } },
    });
  }

  async getMessagesByConversation(conversationId: string) {
    return this.db
      .select()
      .from(messages)
      .where(eq(messages.conversationId, conversationId))
      .orderBy(asc(messages.createdAt));
  }

  async listConversations() {
    return this.db
      .select()
      .from(conversations)
      .orderBy(desc(conversations.createdAt));
  }
}
