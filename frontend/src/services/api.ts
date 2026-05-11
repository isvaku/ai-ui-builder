import {
  type Conversation,
  ConversationSchema,
  type ConversationSummary,
  ConversationSummarySchema,
  type ProviderGroup,
  ProviderGroupSchema,
  type ShowcaseItem,
  ShowcaseItemSchema,
  type SseEvent,
  SseEventSchema,
} from "../types";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";
const API = `${BASE_URL}/api`;

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(body || `Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  generate: (prompt: string, provider?: string, model?: string): Promise<{ id: string }> =>
    request("/generate-ui", {
      method: "POST",
      body: JSON.stringify({ prompt, provider, model }),
    }),

  iterate: (id: string, message: string, provider?: string, model?: string): Promise<{ id: string }> =>
    request(`/generate-ui/${id}/iterate`, {
      method: "POST",
      body: JSON.stringify({ message, provider, model }),
    }),

  getConversation: async (id: string): Promise<Conversation> => {
    const data = await request(`/generate-ui/${id}`);
    return ConversationSchema.parse(data);
  },

  listConversations: async (): Promise<ConversationSummary[]> => {
    const data = await request<unknown[]>("/generate-ui");
    return data.map((item) => ConversationSummarySchema.parse(item));
  },

  getModels: async (): Promise<ProviderGroup[]> => {
    const data = await request<unknown[]>("/generate-ui/models");
    return data.map((item) => ProviderGroupSchema.parse(item));
  },

  getShowcase: async (): Promise<ShowcaseItem[]> => {
    const data = await request<unknown[]>("/generate-ui/showcase");
    return data.map((item) => ShowcaseItemSchema.parse(item));
  },
};

export function openSseStream(
  id: string,
  onEvent: (event: SseEvent) => void,
  onError?: (err: Event) => void,
): EventSource {
  const source = new EventSource(`${API}/generate-ui/${id}/stream`);

  source.onmessage = (e: MessageEvent<string>) => {
    try {
      const result = SseEventSchema.safeParse(JSON.parse(e.data));
      if (result.success) onEvent(result.data);
    } catch {
      // malformed event — ignore
    }
  };

  if (onError) source.onerror = onError;

  return source;
}
