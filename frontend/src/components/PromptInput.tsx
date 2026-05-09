interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  placeholder?: string;
  submitLabel?: string;
}

export function PromptInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
  placeholder = 'Describe the UI you want to build...',
  submitLabel = 'Generate',
}: PromptInputProps) {
  const canSubmit = value.trim().length > 0 && !disabled;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && canSubmit) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="relative rounded-xl border border-neutral-800 bg-neutral-900 p-4 focus-within:border-indigo-500/50 transition-colors duration-200">
      <textarea
        className="w-full bg-transparent resize-none text-neutral-100 placeholder-neutral-600 outline-none text-sm leading-relaxed min-h-[100px]"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        rows={4}
      />
      <div className="flex items-center justify-between mt-3">
        <span className="text-xs text-neutral-700 select-none">
          ⌘ + Enter to submit
        </span>
        <button
          onClick={onSubmit}
          disabled={!canSubmit}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150"
        >
          {submitLabel}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
