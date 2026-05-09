import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { ConversationPanel } from "./components/ConversationPanel";
import { PreviewPanel } from "./components/PreviewPanel";
import { useGeneration } from "./hooks/useGeneration";
import type { AppPhase } from "./types";

function App() {
  const [phase, setPhase] = useState<AppPhase>("landing");
  const { status, messages, currentCode, error, submit } = useGeneration();

  const handleFirstSubmit = (prompt: string) => {
    setPhase("split");
    void submit(prompt);
  };

  if (phase === "split") {
    return (
      <div className="h-full flex">
        <div className="w-2/5 flex flex-col min-h-0">
          <ConversationPanel
            messages={messages}
            status={status}
            onSubmit={submit}
          />
        </div>
        <div className="w-3/5 flex flex-col min-h-0">
          <PreviewPanel code={currentCode} status={status} error={error} />
        </div>
      </div>
    );
  }

  return <LandingPage onSubmit={handleFirstSubmit} />;
}

export default App;
