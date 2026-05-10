import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api";
import type { ConversationSummary } from "../types";

export function useHistory() {
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);

  const refresh = useCallback(async () => {
    try {
      const list = await api.listConversations();
      setConversations(list);
    } catch {
      // history is non-critical — fail silently
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { conversations, refresh };
}
