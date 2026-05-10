import { useState } from "react";
import type { GenerationStatus } from "../types";
import { PreviewRenderer } from "./PreviewRenderer";
import { CodeViewer } from "./CodeViewer";

interface PreviewPanelProps {
  code: string | null;
  status: GenerationStatus;
  error: string | null;
}

type PreviewTab = "preview" | "code";

export function PreviewPanel({ code, status, error }: PreviewPanelProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>("preview");

  const isLoading = (status === "creating" || status === "streaming") && !code;

  return (
    <div className="flex flex-col h-full bg-neutral-900">
      <div className="flex items-center gap-1 px-4 py-2 border-b border-neutral-800 shrink-0">
        {(["preview", "code"] as PreviewTab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 capitalize ${
              activeTab === tab
                ? "bg-neutral-800 text-neutral-100"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-hidden min-h-0">
        {error && !code ? (
          <div className="flex items-center justify-center h-full px-8">
            <div className="text-center">
              <p className="text-red-400 text-sm font-medium mb-1">
                Generation failed
              </p>
              <p className="text-neutral-600 text-xs">{error}</p>
            </div>
          </div>
        ) : isLoading ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-neutral-500 text-sm animate-pulse">
              Generating UI…
            </p>
          </div>
        ) : !code ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-neutral-600 text-sm">
              Your preview will appear here.
            </p>
          </div>
        ) : (
          <div className="w-full h-full">
            <div
              className={activeTab === "preview" ? "w-full h-full" : "hidden"}
            >
              <PreviewRenderer code={code} />
            </div>
            <div className={activeTab === "code" ? "w-full h-full" : "hidden"}>
              <CodeViewer code={code} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
