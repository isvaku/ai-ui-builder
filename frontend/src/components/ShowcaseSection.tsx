import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { ShowcaseItem } from "../types";
import { ShowcaseCard } from "./ShowcaseCard";

interface ShowcaseSectionProps {
  onSelect: (id: string) => void;
}

export function ShowcaseSection({ onSelect }: ShowcaseSectionProps) {
  const [items, setItems] = useState<ShowcaseItem[]>([]);

  useEffect(() => {
    void api.getShowcase().then(setItems).catch(() => {});
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="mt-16 w-full">
      <p className="text-neutral-600 text-xs text-center mb-4 uppercase tracking-widest">
        Built with AI UI Builder
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((item) => (
          <ShowcaseCard key={item.id} item={item} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}
