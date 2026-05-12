# AI UI Builder

A simplified v0-like tool: describe a UI in plain language, get a live visual preview. Built as a take-home challenge.

---

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite 8, TypeScript, Tailwind CSS v4 |
| Backend | NestJS 11, TypeScript |
| Database | PostgreSQL 16 (Docker), Drizzle ORM |
| AI | Vercel AI SDK (`ai`, `@ai-sdk/anthropic`, `@ai-sdk/openai`, `@ai-sdk/google`) |
| Validation | Zod (frontend + backend), class-validator (NestJS DTOs) |
| Streaming | Server-Sent Events (SSE) |

---

## Quick start (Docker)

```bash
cp .env.example .env          # fill in ANTHROPIC_API_KEY
docker compose up             # postgres → migrate → backend + frontend
```

Frontend → `http://localhost:5173`  
Backend → `http://localhost:3000`

To pre-populate the showcase section with 8 example UIs:

```bash
docker compose --profile seed up
```

---

## Local development

### Prerequisites

- Node.js 20+
- pnpm
- Docker Desktop

### 1 — Database

```bash
docker compose up postgres -d
```

### 2 — Backend

```bash
cd backend
cp .env.example .env          # fill in ANTHROPIC_API_KEY
pnpm install
pnpm run db:migrate
pnpm run start:dev
```

Optionally seed showcase data:

```bash
pnpm run db:seed
```

Backend runs on `http://localhost:3000`.

### 3 — Frontend

```bash
cd frontend
cp .env.example .env
pnpm install
pnpm dev
```

Frontend runs on `http://localhost:5173`.

---

## Environment Variables

### Root `.env` (Docker Compose)

```env
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=                       # optional — only needed when AI_PROVIDER=openai
GOOGLE_GENERATIVE_AI_API_KEY=         # optional — only needed when AI_PROVIDER=google
AI_PROVIDER=anthropic
AI_MODEL=claude-sonnet-4-6
```

### `backend/.env`

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/ai_ui_builder
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=                       # optional
GOOGLE_GENERATIVE_AI_API_KEY=         # optional
AI_PROVIDER=anthropic
AI_MODEL=claude-sonnet-4-6
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

### `frontend/.env`

```env
VITE_API_URL=http://localhost:3000
```

---

## How It Works

### Request flow

```text
User prompt
  ↓
POST /api/generate-ui            → saves conversation + message, starts AI stream, returns { id }
GET  /api/generate-ui/:id/stream → SSE: replays buffered chunks, then subscribes to live stream
POST /api/generate-ui/:id/iterate → adds follow-up message, starts new AI stream on same conversation
GET  /api/generate-ui/showcase   → up to 12 most recent conversations with generated code
GET  /api/generate-ui/models     → curated list of available AI providers and models
```

The POST returns immediately so the frontend can open the SSE connection and show streaming feedback in real time.

### SSE buffer (race condition fix)

Each active generation has an in-memory buffer:

```ts
{ chunks: string[], done: boolean, subject: Subject<string> }
```

When the SSE client connects late (POST finished before GET /stream was opened), it replays `chunks[]` first, then subscribes to the live `Subject`. Nothing is ever missed regardless of timing.

### AI response format

Claude always returns a JSON envelope — never raw text:

```json
{ "type": "code", "message": "Here's your landing page.", "code": "function GeneratedPage() { ... }" }
{ "type": "chat", "message": "Sure, I can make it darker." }
```

This lets the same conversation support both UI generation and open-ended follow-up questions. The backend parses the envelope with Zod and stores `content` (human-readable message) and `generatedCode` (TSX) as separate columns.

### Conversation iteration

When the user follows up, the backend reconstructs the full AI conversation from the DB before calling the model again. Assistant messages are re-serialized as their original JSON envelopes so the model sees its own prior responses in the format it understands.

---

## AI Provider & Model Selection

The model selector on the landing page is populated by `GET /api/generate-ui/models`, which returns a curated list:

- **Anthropic** — Claude Sonnet 4.6, Claude Opus 4.7, Claude Haiku 4.5
- **OpenAI** — GPT-4o, GPT-4o mini, o3-mini
- **Google** — Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 2.0 Flash

The selected provider and model travel with every generate/iterate request. The backend `AiService` routes the call through a provider factory map at request time:

```ts
// ai.service.ts — constructor
this.providerFactories = {
  anthropic: createAnthropic({ apiKey: config.getOrThrow('ANTHROPIC_API_KEY') }),
  openai:    createOpenAI({ apiKey: config.get('OPENAI_API_KEY', '') }),
  google:    createGoogleGenerativeAI({ apiKey: config.get('GOOGLE_GENERATIVE_AI_API_KEY', '') }),
};

private buildModel(provider: string, modelId: string) {
  const factory = this.providerFactories[provider] ?? this.providerFactories['anthropic'];
  return factory(modelId);
}
```

**Adding a new provider:** install `@ai-sdk/<provider>`, add a key to `providerFactories` in the `AiService` constructor, and add the provider group to `getModels()` in `generate-ui.service.ts`. The frontend picks it up automatically.

### Why Vercel AI SDK instead of individual provider SDKs

Each AI provider ships its own SDK with a different API surface: Anthropic uses `client.messages.stream(...)`, OpenAI uses `client.chat.completions.create({ stream: true })`, Google uses its own `generateContentStream`. Handling all three independently would mean:

- Three different streaming APIs to integrate and maintain.
- Three different error shapes to normalize.
- Provider-specific branching scattered across `AiService` instead of isolated to a single factory call.
- Any new provider requires learning its SDK, wiring up its streaming loop, and mapping its error model.

The Vercel AI SDK provides a single unified interface (`streamText`) that works identically regardless of the underlying provider. Each provider is a thin adapter (`@ai-sdk/anthropic`, `@ai-sdk/openai`, `@ai-sdk/google`) that conforms to the same `LanguageModel` interface. The result is that `AiService` contains zero provider-specific branching in its streaming logic — all branching is confined to the factory map in the constructor. Swapping models or adding a provider is a one-line change, and error handling, token counting, and stream lifecycle work the same way for all of them.

---

## Showcase & Seed

The landing page shows a scrollable grid of past generated UIs. Each card renders a live scaled-down iframe (25% scale) on hover so the preview is always accurate.

`GET /api/generate-ui/showcase` returns up to 12 conversations that have at least one assistant message with generated code, ordered by most recent.

To pre-populate with 8 curated example UIs (SaaS landing, analytics dashboard, sign-up form, pricing page, product card, team directory, FAQ accordion, Kanban board):

```bash
# local
cd backend && pnpm run db:seed

# Docker
docker compose --profile seed up
```

The seed script is idempotent — it skips if any conversations already exist.

---

## How Code Is Rendered

Generated components run inside a **sandboxed `<iframe srcdoc>`**. The iframe carries its own self-contained runtime:

1. Loads Tailwind CSS CDN, React 18 UMD, ReactDOM 18 UMD, and Babel standalone from CDN.
2. Listens for `postMessage({ type: 'render', code })` from the parent.
3. Strips `export`/`import` statements from the received code.
4. Transpiles JSX with `Babel.transform`.
5. Executes via `new Function(...)` and mounts with `ReactDOM.createRoot`.
6. Posts `{ type: 'ready' }` back to the parent when scripts have loaded, so the parent waits before sending code (avoids a postMessage race condition).

The iframe uses `sandbox="allow-scripts"` without `allow-same-origin`, which means generated code cannot access localStorage, cookies, or the parent frame.

**Security trade-offs:** `allow-scripts` lets arbitrary JavaScript run inside the iframe. The sandbox prevents it from affecting the parent page, but a production deployment should add a strict Content Security Policy and serve the iframe from a separate origin.

---

## Tests

### Backend (Jest)

```bash
cd backend && pnpm test
```

| File | What it covers |
| --- | --- |
| `src/ai/ai.service.spec.ts` | `parseResponse` — valid code envelope, valid chat envelope, malformed JSON fallback, markdown code fence stripping |
| `src/generate-ui/generate-ui.service.spec.ts` | SSE buffer — late subscriber replays all buffered chunks + done event; unknown stream ID returns error event |

### Frontend (Vitest)

```bash
cd frontend && pnpm test
```

| File | What it covers |
| --- | --- |
| `src/types/index.spec.ts` | Zod schema validation — `ShowcaseItemSchema`, `ConversationSchema`, `SseEventSchema` discriminated union, `MessageSchema` role enum |
| `src/components/ShowcaseCard.spec.tsx` | Fallback timeout — "Preview unavailable" absent before 8 s, present after; `PreviewRenderer` mocked |

---

## Known Limitations

- **Preview updates on completion only:** Streaming partial JSX would fail to compile at every chunk. A typing indicator covers the wait.
- **In-memory SSE buffer:** The buffer is per-process. Horizontal scaling requires a pub/sub layer (Redis Streams, etc.).
- **No authentication:** Conversations are accessible by ID. A real product would scope history to users.
- **Tailwind CDN in the iframe:** The Play CDN is not production-grade. A real deployment would build a Tailwind stylesheet at generation time.
- **Babel in the browser:** `@babel/standalone` is ~1 MB. A production renderer would move transpilation server-side or to a Web Worker.
- **No CSP header on the iframe:** Sandbox attributes are the only hard boundary. A production setup should add a `Content-Security-Policy` response header.

---

## What I'd Improve With More Time

- **Streaming preview:** Show partial text as the component builds rather than waiting for the full response.
- **Server-side transpilation:** Move Babel out of the iframe and into the backend to reduce client weight and improve security.
- **Dedicated sandbox origin:** Serve the iframe from a separate domain for a hard browser-level security boundary.
- **Redis-backed SSE buffer:** Replace the in-memory Map with Redis Streams for horizontal scaling.
- **Authentication + per-user history:** Scope conversations to accounts.
- **Export:** Download the generated component as a `.tsx` file or a standalone HTML file.
- **More tests:** Integration tests for the iframe renderer's postMessage protocol; E2E coverage for the full generate → stream → render flow.
