import { describe, it, expect } from 'vitest';
import {
  ShowcaseItemSchema,
  ConversationSchema,
  SseEventSchema,
  MessageSchema,
} from './index';

describe('ShowcaseItemSchema', () => {
  it('accepts a valid showcase item', () => {
    const result = ShowcaseItemSchema.safeParse({
      id: 'abc-123',
      title: 'Landing page',
      generatedCode: 'function GeneratedPage() {}',
    });
    expect(result.success).toBe(true);
  });

  it('rejects a missing generatedCode field', () => {
    const result = ShowcaseItemSchema.safeParse({ id: 'abc-123', title: 'Landing page' });
    expect(result.success).toBe(false);
  });
});

describe('ConversationSchema', () => {
  it('rejects an object missing the id field', () => {
    const result = ConversationSchema.safeParse({
      title: 'My UI',
      messages: [],
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
    });
    expect(result.success).toBe(false);
  });
});

describe('SseEventSchema', () => {
  it('parses a done event', () => {
    const result = SseEventSchema.safeParse({ type: 'done' });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.type).toBe('done');
  });

  it('parses a chunk event and preserves content', () => {
    const result = SseEventSchema.safeParse({ type: 'chunk', content: 'hello' });
    expect(result.success).toBe(true);
    if (result.success && result.data.type === 'chunk') {
      expect(result.data.content).toBe('hello');
    }
  });
});

describe('MessageSchema', () => {
  it('rejects an invalid role value', () => {
    const result = MessageSchema.safeParse({
      id: '1',
      role: 'system',
      content: 'hello',
      createdAt: '2024-01-01',
    });
    expect(result.success).toBe(false);
  });
});
