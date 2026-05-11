import { useEffect, useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { ConversationPanel } from "./components/ConversationPanel";
import { PreviewPanel } from "./components/PreviewPanel";
import { HistoryList } from "./components/HistoryList";
import { useGeneration } from "./hooks/useGeneration";
import { useHistory } from "./hooks/useHistory";
import type { AppPhase } from "./types";

function App() {
  const [phase, setPhase] = useState<AppPhase>("landing");
  const [selectedProvider, setSelectedProvider] = useState("anthropic");
  const [selectedModel, setSelectedModel] = useState("claude-sonnet-4-6");
  const {
    status,
    messages,
    conversationId,
    currentCode,
    error,
    submit,
    loadConversation,
    reset,
  } = useGeneration();
  const { conversations, refresh } = useHistory();

  // Refresh history each time a generation completes
  useEffect(() => {
    if (status === "done") void refresh();
  }, [status, refresh]);

  const handleFirstSubmit = (prompt: string, provider: string, model: string) => {
    setSelectedProvider(provider);
    setSelectedModel(model);
    setPhase("split");
    void submit(prompt, provider, model);
  };

  const handleSelectHistory = (id: string) => {
    setPhase("split");
    void loadConversation(id);
  };

  const handleNew = () => {
    reset();
    setPhase("landing");
  };

  if (phase === "split") {
    return (
      <div className="h-full flex">
        <div className="w-48 shrink-0 flex flex-col min-h-0">
          <HistoryList
            conversations={conversations}
            activeId={conversationId}
            onSelect={handleSelectHistory}
            onNew={handleNew}
          />
        </div>
        <div className="flex-1 flex min-h-0">
          <div className="w-2/5 flex flex-col min-h-0">
            <ConversationPanel
              messages={messages}
              status={status}
              model={selectedModel}
              error={error}
              onSubmit={(prompt) => void submit(prompt, selectedProvider, selectedModel)}
            />
          </div>
          <div className="flex-1 min-w-0 flex flex-col min-h-0">
            <PreviewPanel code={currentCode} status={status} error={error} />
          </div>
        </div>
      </div>
    );
  }

  return <LandingPage onSubmit={handleFirstSubmit} onSelect={handleSelectHistory} />;
}

export default App;
