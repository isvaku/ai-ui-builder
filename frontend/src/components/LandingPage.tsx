import { useState } from "react";
import { useModels } from "../hooks/useModels";
import { ModelSelector } from "./ModelSelector";
import { PromptInput } from "./PromptInput";
import { ShowcaseSection } from "./ShowcaseSection";

const EXAMPLES = [
  "Create a landing page for an AI course for entrepreneurs.",
  "Create a modern landing page for a personal finance app.",
  "Create a pricing section for a SaaS product with three plans.",
  "Create an event page for a technology meetup about AI.",
];

interface LandingPageProps {
  onSubmit: (prompt: string, provider: string, model: string) => void;
  onSelect: (id: string) => void;
}

export function LandingPage({ onSubmit, onSelect }: LandingPageProps) {
  const [prompt, setPrompt] = useState("");
  const { providers, selectedProvider, selectedModel, selectModel } =
    useModels();

  const handleSubmit = () => {
    if (prompt.trim()) onSubmit(prompt.trim(), selectedProvider, selectedModel);
  };

  return (
    <div className="h-full bg-neutral-950 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-neutral-600 [&::-webkit-scrollbar-thumb]:rounded-sm hover:[&::-webkit-scrollbar-thumb]:bg-neutral-500">
      {/* Hero — centered in the viewport */}
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-2xl flex flex-col items-center">
          {/* Logo + title */}
          <div className="flex items-center gap-2.5 mb-4">
            <span className="text-indigo-500 text-2xl leading-none">◆</span>
            <span className="text-neutral-100 text-xl font-semibold tracking-tight">
              AI UI Builder
            </span>
          </div>

          {/* Tagline */}
          <p className="text-neutral-500 text-sm mb-10 text-center">
            Describe a UI in plain language. Get a live visual preview.
          </p>

          {/* Prompt input */}
          <div className="w-full">
            <PromptInput
              value={prompt}
              onChange={setPrompt}
              onSubmit={handleSubmit}
            />
          </div>

          {/* Model selector */}
          <div className="w-full flex justify-end mt-2">
            <ModelSelector
              providers={providers}
              selectedModel={selectedModel}
              onChange={selectModel}
            />
          </div>

          {/* Example prompts */}
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            {EXAMPLES.map((example) => (
              <button
                key={example}
                onClick={() => setPrompt(example)}
                className="text-xs text-neutral-600 hover:text-neutral-300 border border-neutral-800 hover:border-neutral-700 rounded-full px-3 py-1.5 transition-colors duration-150 text-left"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800 bg-neutral-900/40">
        <div className="max-w-2xl mx-auto px-4 py-16">
          <ShowcaseSection onSelect={onSelect} />
        </div>
      </div>
    </div>
  );
}
