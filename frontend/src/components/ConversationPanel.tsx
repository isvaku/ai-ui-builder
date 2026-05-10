import { useEffect, useRef, useState } from 'react';
import type { GenerationStatus, LocalMessage } from '../types';
import { MessageBubble } from './MessageBubble';
import { PromptInput } from './PromptInput';

interface ConversationPanelProps {
  messages: LocalMessage[];
  status: GenerationStatus;
  onSubmit: (prompt: string) => void;
}

export function ConversationPanel({ messages, status, onSubmit }: ConversationPanelProps) {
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
        <span className="text-neutral-300 text-sm font-medium flex-1">Conversation</span>
        <button
          onClick={() => {
            const first = messages.find((m) => m.role === 'user');
            if (first) onSubmit(`Regenerate — create a completely new design variation for: ${first.content}`);
          }}
          disabled={isGenerating || messages.length === 0}
          title="Regenerate"
          className="text-neutral-600 hover:text-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-150"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
            <path d="M21 3v5h-5"/>
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
            <path d="M8 16H3v5"/>
          </svg>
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
