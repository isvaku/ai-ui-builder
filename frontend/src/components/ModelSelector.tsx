import type { ProviderGroup } from "../types";

interface ModelSelectorProps {
  providers: ProviderGroup[];
  selectedModel: string;
  onChange: (modelId: string) => void;
}

export function ModelSelector({ providers, selectedModel, onChange }: ModelSelectorProps) {
  if (providers.length === 0) return null;

  return (
    <select
      value={selectedModel}
      onChange={(e) => onChange(e.target.value)}
      className="text-xs bg-neutral-900 text-neutral-400 border border-neutral-800 rounded-md px-2 py-1.5 hover:border-neutral-700 hover:text-neutral-300 focus:outline-none focus:border-indigo-500 transition-colors duration-150 cursor-pointer"
    >
      {providers.map((group) => (
        <optgroup key={group.provider} label={group.label}>
          {group.models.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
