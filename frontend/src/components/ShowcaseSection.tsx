import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { api } from "../services/api";
import type { ShowcaseItem } from "../types";
import { ShowcaseCard } from "./ShowcaseCard";

interface ShowcaseSectionProps {
  onSelect: (id: string) => void;
}

const VISIBLE = 3;

export function ShowcaseSection({ onSelect }: ShowcaseSectionProps) {
  const [items, setItems] = useState<ShowcaseItem[]>([]);
  const [startIndex, setStartIndex] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    void api.getShowcase().then(setItems).catch(() => {});
  }, []);

  if (items.length === 0) return null;

  const canCycle = items.length > VISIBLE;

  const navigate = (dir: 1 | -1) => {
    if (!canCycle) return;
    setFading(true);
    setTimeout(() => {
      setStartIndex((i) => (i + dir + items.length) % items.length);
      setFading(false);
    }, 200);
  };

  const visibleItems = Array.from(
    { length: Math.min(VISIBLE, items.length) },
    (_, i) => items[(startIndex + i) % items.length],
  );

  return (
    <div className="mt-16 w-full">
      <h2 className="text-neutral-400 text-sm text-center mb-6 uppercase tracking-widest font-semibold">
        Built with AI UI Builder
      </h2>
      <div className="relative flex items-center gap-2">
        <button
          onClick={() => navigate(-1)}
          disabled={!canCycle}
          className="flex-none p-1.5 rounded-lg text-neutral-600 hover:text-neutral-300 hover:bg-neutral-800 disabled:opacity-0 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>

        <div
          className="grid grid-cols-3 gap-3 flex-1 transition-opacity duration-150"
          style={{ opacity: fading ? 0 : 1 }}
        >
          {visibleItems.map((item) => (
            <ShowcaseCard
              key={item.id}
              item={item}
              onSelect={onSelect}
            />
          ))}
        </div>

        <button
          onClick={() => navigate(1)}
          disabled={!canCycle}
          className="flex-none p-1.5 rounded-lg text-neutral-600 hover:text-neutral-300 hover:bg-neutral-800 disabled:opacity-0 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {canCycle && (
        <div className="flex justify-center gap-1.5 mt-4">
          {items.map((_, i) => (
            <div
              key={i}
              className={`w-1 h-1 rounded-full transition-colors ${
                i === startIndex ? "bg-neutral-400" : "bg-neutral-700"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
