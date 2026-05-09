import type { LocalMessage } from "../types";

interface MessageBubbleProps {
  message: LocalMessage;
}

function TypingDots() {
  return (
    <div className="flex gap-1 items-center py-0.5">
      <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-bounce [animation-delay:-0.3s]" />
      <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-bounce [animation-delay:-0.15s]" />
      <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 animate-bounce" />
    </div>
  );
}

export function MessageBubble({ message }: MessageBubbleProps) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-indigo-600 px-4 py-2.5">
          <p className="text-sm text-white leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-neutral-800 px-4 py-2.5">
        {message.isStreaming ? (
          <TypingDots />
        ) : (
          <div className="text-sm text-neutral-200 leading-relaxed">
            <p className="whitespace-pre-wrap">{message.content}</p>
            {message.generatedCode && (
              <p className="mt-2 text-xs text-indigo-400">
                UI generated — see preview →
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
