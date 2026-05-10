import { useEffect, useState } from "react";
import { Monitor, Tablet, Smartphone } from "lucide-react";
import type { GenerationStatus } from "../types";
import { PreviewRenderer } from "./PreviewRenderer";
import { CodeViewer } from "./CodeViewer";

interface PreviewPanelProps {
  code: string | null;
  status: GenerationStatus;
  error: string | null;
}

type PreviewTab = "preview" | "code";
type PreviewSize = "desktop" | "tablet" | "mobile";

const SIZE_CLASSES: Record<PreviewSize, string> = {
  desktop: "h-full",
  tablet: "max-w-[768px] mx-auto h-full",
  mobile: "max-w-[375px] mx-auto h-full",
};


export function PreviewPanel({ code, status, error }: PreviewPanelProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>("preview");
  const [previewSize, setPreviewSize] = useState<PreviewSize>("desktop");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPreviewSize("desktop");
  }, [activeTab]);

  const isLoading = (status === "creating" || status === "streaming") && !code;

  const handleCopy = () => {
    if (!code) return;
    void navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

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

        <div className="flex-1" />

        {activeTab === "preview" && code && (
          <div className="flex items-center gap-0.5">
            {(["desktop", "tablet", "mobile"] as PreviewSize[]).map((size) => (
              <button
                key={size}
                onClick={() => setPreviewSize(size)}
                title={size.charAt(0).toUpperCase() + size.slice(1)}
                className={`p-1.5 rounded transition-colors duration-150 ${
                  previewSize === size
                    ? "text-neutral-100"
                    : "text-neutral-600 hover:text-neutral-300"
                }`}
              >
                {size === "desktop" ? (
                  <Monitor size={13} />
                ) : size === "tablet" ? (
                  <Tablet size={13} />
                ) : (
                  <Smartphone size={13} />
                )}
              </button>
            ))}
          </div>
        )}

        {activeTab === "code" && code && (
          <button
            onClick={handleCopy}
            className="text-xs text-neutral-500 hover:text-neutral-200 transition-colors duration-150 px-2 py-1"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        )}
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
          <div className="w-full h-full overflow-hidden">
            <div
              className={activeTab === "preview" ? "w-full h-full" : "hidden"}
            >
              <div className={`${SIZE_CLASSES[previewSize]} transition-all duration-300`}>
                <PreviewRenderer code={code} />
              </div>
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
