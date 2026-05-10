import { useState } from "react";
import type { ShowcaseItem } from "../types";
import { PreviewRenderer } from "./PreviewRenderer";

interface ShowcaseCardProps {
  item: ShowcaseItem;
  onSelect: (id: string) => void;
}

export function ShowcaseCard({ item, onSelect }: ShowcaseCardProps) {
  const [shown, setShown] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={() => onSelect(item.id)}
      onMouseEnter={() => { setShown(true); setHovered(true); }}
      onMouseLeave={() => setHovered(false)}
      className="relative h-48 w-full overflow-hidden rounded-lg border border-neutral-800 hover:border-neutral-600 bg-neutral-900 transition-colors duration-150 text-left"
    >
      {/* Scaled live preview — lazy mounted on first hover */}
      {shown && (
        <div
          className="absolute inset-0 overflow-hidden transition-opacity duration-200"
          style={{ opacity: hovered ? 1 : 0, pointerEvents: "none" }}
        >
          <div
            style={{
              width: "400%",
              height: "400%",
              transform: "scale(0.25)",
              transformOrigin: "top left",
            }}
          >
            <PreviewRenderer code={item.generatedCode} />
          </div>
        </div>
      )}

      {/* Title overlay — shown when not hovering; fades to gradient label when hovering */}
      <div
        className="absolute inset-0 flex items-center justify-center p-4 transition-opacity duration-200"
        style={{ opacity: hovered ? 0 : 1 }}
      >
        <p className="text-xs text-neutral-500 text-center leading-relaxed">
          {item.title}
        </p>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-200"
        style={{ opacity: hovered ? 1 : 0, pointerEvents: "none" }}
      >
        <p className="text-xs text-neutral-200 font-medium truncate">
          {item.title}
        </p>
      </div>
    </button>
  );
}
