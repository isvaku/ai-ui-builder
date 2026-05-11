import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { GenerationStatus, LocalMessage } from '../types';
import { MessageBubble } from './MessageBubble';
import { PromptInput } from './PromptInput';

interface ConversationPanelProps {
  messages: LocalMessage[];
  status: GenerationStatus;
  model: string;
  error: string | null;
  onSubmit: (prompt: string) => void;
}

export function ConversationPanel({ messages, status, model, error, onSubmit }: ConversationPanelProps) {
  const [prompt, setPrompt] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const isGenerating = status === 'creating' || status === 'streaming';

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = () => {
    if (prompt.trim()) {
      onSubmit(prompt.trim());
      setPrompt('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-neutral-950 border-r border-neutral-800">
      <div className="px-4 py-3 border-b border-neutral-800 flex items-center gap-2 shrink-0">
        <span className="text-indigo-500 text-sm leading-none">◆</span>
        <span className="text-neutral-300 text-sm font-medium">Conversation</span>
        <span className="text-neutral-600 text-xs flex-1 ml-2 truncate">{model}</span>
        <button
          onClick={() => {
            const first = messages.find((m) => m.role === 'user');
            if (first) onSubmit(`Regenerate — create a completely new design variation for: ${first.content}`);
          }}
          disabled={isGenerating || messages.length === 0}
          title="Regenerate"
          className="text-neutral-600 hover:text-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-150"
        >
          <RotateCcw size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0">
        {messages.length === 0 && (
          <p className="text-neutral-600 text-sm text-center mt-8">
            Your conversation will appear here.
          </p>
        )}
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {error && status === 'error' && (
          <div className="text-red-400 text-xs bg-red-950/40 border border-red-900/50 rounded-lg px-3 py-2">
            {error}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="px-4 pb-4 pt-2 border-t border-neutral-800 shrink-0">
        <PromptInput
          value={prompt}
          onChange={setPrompt}
          onSubmit={handleSubmit}
          disabled={isGenerating}
          placeholder="Follow up or refine..."
          submitLabel="Send"
        />
      </div>
    </div>
  );
}
