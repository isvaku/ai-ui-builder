import { useEffect, useRef, useState } from "react";
import { api, openSseStream } from "../services/api";
import type { GenerationStatus, LocalMessage } from "../types";

export function useGeneration() {
  const [status, setStatus] = useState<GenerationStatus>("idle");
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<LocalMessage[]>([]);
  const [currentCode, setCurrentCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const sseRef = useRef<EventSource | null>(null);

  function closeSse() {
    sseRef.current?.close();
    sseRef.current = null;
  }

  async function submit(prompt: string, provider?: string, model?: string) {
    if (status === "creating" || status === "streaming") return;

    closeSse();
    setError(null);

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: "user", content: prompt },
      { id: "streaming", role: "assistant", content: "", isStreaming: true },
    ]);
    setStatus("creating");

    try {
      let id: string;
      if (conversationId === null) {
        const result = await api.generate(prompt, provider, model);
        id = result.id;
        setConversationId(id);
      } else {
        await api.iterate(conversationId, prompt, provider, model);
        id = conversationId;
      }

      setStatus("streaming");

      sseRef.current = openSseStream(
        id,
        async (event) => {
          if (event.type === "done") {
            closeSse();
            try {
              const conv = await api.getConversation(id);
              const lastMsg = conv.messages[conv.messages.length - 1];
              setMessages((prev) =>
                prev
                  .filter((m) => m.id !== "streaming")
                  .concat([
                    {
                      id: lastMsg.id,
                      role: "assistant" as const,
                      content: lastMsg.content,
                      generatedCode: lastMsg.generatedCode,
                    },
                  ]),
              );
              if (lastMsg.generatedCode) setCurrentCode(lastMsg.generatedCode);
              setStatus("done");
            } catch {
              setError("Failed to load response");
              setStatus("error");
              setMessages((prev) => prev.filter((m) => m.id !== "streaming"));
            }
          } else if (event.type === "error") {
            closeSse();
            setError(event.message);
            setStatus("error");
            setMessages((prev) => prev.filter((m) => m.id !== "streaming"));
          }
          // 'chunk' events are not shown as partial text — typing dots handle the UX
        },
        () => {
          closeSse();
          setError("Connection lost");
          setStatus("error");
          setMessages((prev) => prev.filter((m) => m.id !== "streaming"));
        },
      );
    } catch (err) {
      closeSse();
      setError(err instanceof Error ? err.message : "Unknown error");
      setStatus("error");
      setMessages((prev) => prev.filter((m) => m.id !== "streaming"));
    }
  }

  async function loadConversation(id: string) {
    if (status === "creating" || status === "streaming") return;
    closeSse();
    setError(null);
    setStatus("creating");
    try {
      const conv = await api.getConversation(id);
      setConversationId(id);
      setMessages(
        conv.messages.map((msg) => ({
          id: msg.id,
          role: msg.role,
          content: msg.content,
          generatedCode: msg.generatedCode,
        })),
      );
      const lastCode = [...conv.messages]
        .reverse()
        .find((m) => m.generatedCode)?.generatedCode;
      if (lastCode) setCurrentCode(lastCode);
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load conversation");
      setStatus("error");
    }
  }

  function reset() {
    closeSse();
    setStatus("idle");
    setConversationId(null);
    setMessages([]);
    setCurrentCode(null);
    setError(null);
  }

  useEffect(() => () => closeSse(), []);

  return { status, messages, conversationId, currentCode, error, submit, loadConversation, reset };
}
