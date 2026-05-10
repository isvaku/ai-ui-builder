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

// ── Real API ─────────────────────────────────────────────────────────────────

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

// ── Mock API (VITE_MOCK_API=true) ─────────────────────────────────────────────

const MOCK_MODE = import.meta.env.VITE_MOCK_API === "true";

let _mockPrompt = "";

const MOCK_CODE = `function GeneratedPage() {
  const [registered, setRegistered] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-800">
        <span className="text-indigo-400 font-bold text-lg">AI Meetup</span>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-2 rounded-lg transition-colors">
          Register Now
        </button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 py-20 text-center">
        <div className="inline-block bg-indigo-900/30 text-indigo-400 text-sm px-4 py-1.5 rounded-full mb-6 border border-indigo-800">
          June 14, 2026 · San Francisco, CA
        </div>
        <h1 className="text-5xl font-bold mb-6 leading-tight">
          The Future of AI<br />
          <span className="text-indigo-400">Starts Here</span>
        </h1>
        <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
          Join 500+ engineers, founders, and researchers exploring the cutting edge of artificial intelligence.
        </p>
        {registered ? (
          <div className="inline-flex items-center gap-2 bg-green-900/30 text-green-400 border border-green-800 px-6 py-3 rounded-xl">
            ✓ You are registered!
          </div>
        ) : (
          <button
            onClick={() => setRegistered(true)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
          >
            Reserve Your Spot
          </button>
        )}
      </div>

      <div className="max-w-4xl mx-auto px-8 pb-20 grid grid-cols-3 gap-6">
        {[
          { title: "Keynotes", desc: "World-class speakers from top AI labs" },
          { title: "Workshops", desc: "Hands-on sessions with real tools" },
          { title: "Networking", desc: "Meet your next co-founder or hire" },
        ].map((item) => (
          <div key={item.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">{item.title}</h3>
            <p className="text-gray-400 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`;

function buildMockConversation(id: string): Conversation {
  const now = new Date().toISOString();
  return ConversationSchema.parse({
    id,
    title: _mockPrompt.slice(0, 60),
    messages: [
      {
        id: "mock-u1",
        role: "user",
        content: _mockPrompt,
        generatedCode: null,
        createdAt: now,
      },
      {
        id: "mock-a1",
        role: "assistant",
        content:
          "Here's your event page with a registration button and feature highlights.",
        generatedCode: MOCK_CODE,
        createdAt: now,
      },
    ],
    createdAt: now,
    updatedAt: now,
  });
}

function mockOpenSseStream(
  id: string,
  onEvent: (event: SseEvent) => void,
): EventSource {
  const timer = setTimeout(() => onEvent({ type: "done" }), 1500);
  return { close: () => clearTimeout(timer) } as unknown as EventSource;
}

// ── Exported API ──────────────────────────────────────────────────────────────

export const api = {
  generate: (prompt: string, provider?: string, model?: string): Promise<{ id: string }> => {
    if (MOCK_MODE) {
      _mockPrompt = prompt;
      return Promise.resolve({ id: "mock-id" });
    }
    return request("/generate-ui", {
      method: "POST",
      body: JSON.stringify({ prompt, provider, model }),
    });
  },

  iterate: (id: string, message: string, provider?: string, model?: string): Promise<{ id: string }> => {
    if (MOCK_MODE) {
      _mockPrompt = message;
      return Promise.resolve({ id: "mock-id" });
    }
    return request(`/generate-ui/${id}/iterate`, {
      method: "POST",
      body: JSON.stringify({ message, provider, model }),
    });
  },

  getConversation: async (id: string): Promise<Conversation> => {
    if (MOCK_MODE) return buildMockConversation(id);
    const data = await request(`/generate-ui/${id}`);
    return ConversationSchema.parse(data);
  },

  listConversations: async (): Promise<ConversationSummary[]> => {
    if (MOCK_MODE) return [];
    const data = await request<unknown[]>("/generate-ui");
    return data.map((item) => ConversationSummarySchema.parse(item));
  },

  getModels: async (): Promise<ProviderGroup[]> => {
    if (MOCK_MODE) return [];
    const data = await request<unknown[]>("/generate-ui/models");
    return data.map((item) => ProviderGroupSchema.parse(item));
  },

  getShowcase: async (): Promise<ShowcaseItem[]> => {
    if (MOCK_MODE) return [];
    const data = await request<unknown[]>("/generate-ui/showcase");
    return data.map((item) => ShowcaseItemSchema.parse(item));
  },
};

export function openSseStream(
  id: string,
  onEvent: (event: SseEvent) => void,
  onError?: (err: Event) => void,
): EventSource {
  if (MOCK_MODE) return mockOpenSseStream(id, onEvent);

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
