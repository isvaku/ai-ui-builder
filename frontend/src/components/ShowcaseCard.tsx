import { useRef, useState } from "react";
import type { ShowcaseItem } from "../types";
import { PreviewRenderer } from "./PreviewRenderer";

interface ShowcaseCardProps {
  item: ShowcaseItem;
  onSelect: (id: string) => void;
}

export function ShowcaseCard({ item, onSelect }: ShowcaseCardProps) {
  const [shown, setShown] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [failed, setFailed] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    setShown(true);
    setHovered(true);
    if (!rendered && !failed) {
      timeoutRef.current = setTimeout(() => setFailed(true), 8000);
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleRendered = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setRendered(true);
  };

  return (
    <button
      id={item.id}
      onClick={() => onSelect(item.id)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative h-48 w-full overflow-hidden rounded-lg border border-neutral-800 hover:border-neutral-600 bg-neutral-900 transition-colors duration-150 text-left"
    >
      {shown && (
        <>
          <div
            className="absolute inset-0 overflow-hidden transition-opacity duration-300"
            style={{
              opacity: hovered && rendered ? 1 : 0,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: "400%",
                height: "400%",
                transform: "scale(0.25)",
                transformOrigin: "top left",
              }}
            >
              <PreviewRenderer
                code={item.generatedCode}
                onRendered={handleRendered}
                onError={() => setFailed(true)}
              />
            </div>
          </div>

          {!failed && hovered && (
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300"
              style={{ opacity: rendered ? 0 : 1 }}
            >
              <div className="w-5 h-5 rounded-full border-2 border-neutral-700 border-t-neutral-400 animate-spin" />
            </div>
          )}

          {failed && (
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-200"
              style={{ opacity: hovered ? 1 : 0 }}
            >
              <p className="text-neutral-600 text-xs">Preview unavailable</p>
            </div>
          )}
        </>
      )}

      <div
        className="absolute inset-0 flex items-center justify-center p-4 transition-opacity duration-200"
        style={{ opacity: hovered ? 0 : 1 }}
      >
        <p className="text-xs text-neutral-500 text-center leading-relaxed">
          {item.title}
        </p>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 p-3 bg-linear-to-t from-black/80 to-transparent transition-opacity duration-200"
        style={{ opacity: hovered ? 1 : 0, pointerEvents: "none" }}
      >
        <p className="text-xs text-neutral-200 font-medium truncate">
          {item.title}
        </p>
      </div>
    </button>
  );
}
