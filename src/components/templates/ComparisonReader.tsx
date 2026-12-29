"use client";

import { useRef, useState, type ReactNode } from "react";

export function ComparisonReader({ a, b, children }: { a: string; b: string; children: ReactNode }) {
  const region = useRef<HTMLDivElement>(null);
  const [column, setColumn] = useState<number | null>(null);

  return (
    <div className="comparison-reader" data-column={column}>
      <div role="group" aria-label="Highlight a comparison column" className="mb-3 flex flex-wrap gap-2">
        {[a, b].map((name, i) => (
          <button key={name} type="button" aria-pressed={column === i}
            className="min-h-11 rounded-[14px] border border-line-strong px-4 text-sm font-semibold aria-pressed:border-accent aria-pressed:bg-accent-tint"
            onClick={(event) => {
              setColumn(column === i ? null : i);
              const el = region.current;
              if (!el || column === i || el.scrollWidth <= el.clientWidth) return;
              el.scrollTo({
                left: i === 0 ? 0 : el.scrollWidth - el.clientWidth,
                behavior: event.detail && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant",
              });
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div ref={region} tabIndex={0} role="region" aria-label={`${a} compared with ${b}`}
        className="overflow-x-auto overscroll-x-contain rounded-[14px] border border-line bg-surface shadow-card">
        {children}
      </div>
    </div>
  );
}
