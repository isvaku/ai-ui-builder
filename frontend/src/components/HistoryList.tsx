import type { ConversationSummary } from "../types";

interface HistoryListProps {
  conversations: ConversationSummary[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
}

export function HistoryList({
  conversations,
  activeId,
  onSelect,
  onNew,
}: HistoryListProps) {
  return (
    <div className="flex flex-col h-full bg-neutral-950 border-r border-neutral-800">
      <div className="px-3 py-3 border-b border-neutral-800 shrink-0 flex items-center gap-2">
        <span className="text-indigo-500 text-sm leading-none">◆</span>
        <span className="text-neutral-400 text-xs font-medium flex-1">History</span>
        <button
          onClick={onNew}
          title="New chat"
          className="text-neutral-600 hover:text-neutral-200 transition-colors duration-150 text-lg leading-none"
        >
          +
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-1">
        {conversations.length === 0 ? (
          <p className="text-neutral-700 text-xs text-center px-3 pt-6">
            No history yet.
          </p>
        ) : (
          <ul>
            {conversations.map((conv) => (
              <li key={conv.id}>
                <button
                  onClick={() => onSelect(conv.id)}
                  className={`w-full text-left px-3 py-2 text-xs truncate transition-colors duration-150 ${
                    activeId === conv.id
                      ? "text-neutral-100 bg-neutral-800"
                      : "text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900"
                  }`}
                >
                  {conv.title}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
