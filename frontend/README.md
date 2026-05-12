# AI UI Builder — Frontend

React SPA that handles prompt input, AI response streaming, live preview rendering, and conversation history.

---

## Stack

- **React 19** — UI, hooks
- **Vite 8** — dev server, build
- **TypeScript** — strict mode throughout
- **Tailwind CSS v4** — utility-first styling, custom scrollbars via arbitrary variants
- **Zod** — runtime validation of API responses
- **react-syntax-highlighter** — code view with VS Code Dark+ theme
- **Vitest + @testing-library/react** — unit and component tests

---

## Setup

```bash
cp .env.example .env
pnpm install
pnpm dev
```

Runs on `http://localhost:5173`. Requires the backend on `http://localhost:3000` (or set `VITE_API_URL`).

---

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_URL` | `http://localhost:3000` | Backend base URL |

---

## Project Structure

```text
src/
  components/
    ConversationPanel.tsx   ← chat messages + follow-up input
    PreviewPanel.tsx        ← preview/code tabs, responsive toggle, copy button
    PreviewRenderer.tsx     ← sandboxed iframe + Babel runtime
    CodeViewer.tsx          ← syntax-highlighted TSX with styled scrollbars
    LandingPage.tsx         ← hero prompt + model selector + showcase
    ShowcaseSection.tsx     ← fetches and renders showcase grid
    ShowcaseCard.tsx        ← hover-activated iframe thumbnail
    ModelSelector.tsx       ← grouped provider/model dropdown
    MessageBubble.tsx       ← individual chat message
    PromptInput.tsx         ← auto-resizing textarea + submit
    HistoryList.tsx         ← sidebar list of past conversations
  hooks/
    useGeneration.ts        ← POST + SSE state machine (idle → creating → streaming → done)
    useHistory.ts           ← list of past conversations
    useModels.ts            ← fetches provider/model list, tracks selection
  services/
    api.ts                  ← typed fetch wrappers (generate, iterate, getModels, getShowcase)
  types/
    index.ts                ← Zod schemas + inferred types
  App.tsx                   ← phase switcher (landing | split)
  main.tsx
```

---

## Key Components

### `PreviewRenderer`

Manages a sandboxed `<iframe srcdoc>` that loads its own React/ReactDOM/Babel runtime from CDN. Renders generated TSX by stripping imports, transpiling with Babel, and mounting with `ReactDOM.createRoot`. Uses `postMessage` handshake to avoid a race condition between iframe load and code delivery.

### `useGeneration`

State machine for the full generation lifecycle:

1. `POST /api/generate-ui` → receives `{ id }`, transitions to `streaming`
2. Opens `GET /api/generate-ui/:id/stream` (SSE) → accumulates chunks
3. On `done` event: parses JSON envelope `{ type, message, code? }`, updates state
4. Follow-up: `POST /api/generate-ui/:id/iterate` → repeats from step 2

### `ShowcaseCard`

Lazy-mounts a `PreviewRenderer` inside a 4× scaled-down wrapper on hover, giving a live thumbnail preview of each generated component without static screenshots.

---

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Dev server with HMR |
| `pnpm build` | Production build to `dist/` |
| `pnpm preview` | Preview production build locally |
| `pnpm lint` | ESLint check |
| `pnpm test` | Run test suite once |
| `pnpm test:watch` | Run tests in watch mode |
