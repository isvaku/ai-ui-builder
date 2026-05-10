import { z } from "zod";

// ── Zod schemas (runtime validation) ────────────────────────────────────────

export const MessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  generatedCode: z.string().nullable().optional(),
  createdAt: z.string(),
});

export const ConversationSchema = z.object({
  id: z.string(),
  title: z.string(),
  messages: z.array(MessageSchema),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const ConversationSummarySchema = z.object({
  id: z.string(),
  title: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const SseEventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("chunk"), content: z.string() }),
  z.object({ type: z.literal("done") }),
  z.object({ type: z.literal("error"), message: z.string() }),
]);

// ── Inferred TypeScript types ────────────────────────────────────────────────

export type Message = z.infer<typeof MessageSchema>;
export type Conversation = z.infer<typeof ConversationSchema>;
export type ConversationSummary = z.infer<typeof ConversationSummarySchema>;
export type SseEvent = z.infer<typeof SseEventSchema>;

export const ModelOptionSchema = z.object({
  id: z.string(),
  label: z.string(),
});

export const ProviderGroupSchema = z.object({
  provider: z.string(),
  label: z.string(),
  models: z.array(ModelOptionSchema),
});

export type ModelOption = z.infer<typeof ModelOptionSchema>;
export type ProviderGroup = z.infer<typeof ProviderGroupSchema>;

export const ShowcaseItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  generatedCode: z.string(),
});

export type ShowcaseItem = z.infer<typeof ShowcaseItemSchema>;

// ── App-level state types ────────────────────────────────────────────────────

export type AppPhase = "landing" | "split";
export type GenerationStatus =
  | "idle"
  | "creating"
  | "streaming"
  | "done"
  | "error";

export interface LocalMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  generatedCode?: string | null;
  isStreaming?: boolean;
}
