import { Inject, Injectable } from '@nestjs/common';
import { and, asc, desc, eq, isNotNull } from 'drizzle-orm';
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

  async getShowcaseItems(limit = 12) {
    const rows = await this.db
      .select({
        id: conversations.id,
        title: conversations.title,
        generatedCode: messages.generatedCode,
      })
      .from(conversations)
      .innerJoin(
        messages,
        and(
          eq(messages.conversationId, conversations.id),
          eq(messages.role, 'assistant'),
          isNotNull(messages.generatedCode),
        ),
      )
      .orderBy(desc(conversations.createdAt), desc(messages.createdAt))
      .limit(limit * 3);

    const seen = new Set<string>();
    const result: { id: string; title: string; generatedCode: string }[] = [];
    for (const row of rows) {
      if (seen.has(row.id) || !row.generatedCode) continue;
      seen.add(row.id);
      result.push({ id: row.id, title: row.title, generatedCode: row.generatedCode });
      if (result.length >= limit) break;
    }
    return result;
  }
}
