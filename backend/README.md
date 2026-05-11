# AI UI Builder — Backend

NestJS API that handles AI generation, conversation history, and SSE streaming.

---

## Stack

- **NestJS 11** — framework, modules, controllers, services
- **Drizzle ORM** — type-safe queries, migrations
- **PostgreSQL 16** — conversation and message storage
- **Vercel AI SDK** (`ai`, `@ai-sdk/anthropic`, `@ai-sdk/openai`) — provider-agnostic streaming
- **Zod** — AI response envelope validation
- **class-validator** — DTO validation

---

## Setup

```bash
cp .env.example .env   # fill in ANTHROPIC_API_KEY
pnpm install
pnpm run db:migrate
pnpm run start:dev
```

Runs on `http://localhost:3000`.

---

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `DATABASE_URL` | — | PostgreSQL connection string |
| `ANTHROPIC_API_KEY` | — | Required for Anthropic models |
| `OPENAI_API_KEY` | _(empty)_ | Required only when `AI_PROVIDER=openai` |
| `AI_PROVIDER` | `anthropic` | Default provider (`anthropic` or `openai`) |
| `AI_MODEL` | `claude-sonnet-4-6` | Default model ID |
| `PORT` | `3000` | HTTP port |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed CORS origin |

---

## API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/generate-ui` | Start a new generation; returns `{ id }` |
| `GET` | `/api/generate-ui/:id/stream` | SSE stream for a generation |
| `POST` | `/api/generate-ui/:id/iterate` | Follow-up prompt on existing conversation |
| `GET` | `/api/generate-ui` | List all conversations |
| `GET` | `/api/generate-ui/:id` | Get conversation with messages |
| `GET` | `/api/generate-ui/showcase` | Up to 12 conversations with generated code |
| `GET` | `/api/generate-ui/models` | Curated list of providers and models |

---

## Project Structure

```
src/
  ai/
    ai.service.ts          ← Vercel AI SDK streaming, provider factory, response parser
    ai.module.ts
  db/
    schema.ts              ← Drizzle table definitions (conversations, messages)
    drizzle.module.ts      ← NestJS module exporting the DRIZZLE token
    seed.ts                ← Standalone seed script
    seed-data.ts           ← 8 curated GeneratedPage TSX components
  generate-ui/
    dto/
      generate-ui.dto.ts   ← GenerateUiDto, IterateDto (with optional provider/model)
    conversation.repository.ts  ← All DB reads and writes
    generate-ui.controller.ts
    generate-ui.service.ts
    generate-ui.module.ts
  app.module.ts
  main.ts
```

---

## Scripts

| Script | Description |
| --- | --- |
| `pnpm run start:dev` | Dev server with watch mode |
| `pnpm run build` | Production build |
| `pnpm run db:migrate` | Run Drizzle migrations |
| `pnpm run db:seed` | Seed 8 showcase conversations |
| `pnpm run db:studio` | Open Drizzle Studio |

---

## Adding an AI Provider

1. Install the adapter: `pnpm add @ai-sdk/<provider>`
2. Add a branch in `AiService.buildModel()` (`src/ai/ai.service.ts`)
3. Add the provider entry to `GenerateUiService.getModels()` (`src/generate-ui/generate-ui.service.ts`)
4. Add the API key env var to `.env.example`

The frontend model selector picks up the new provider automatically on the next fetch.
