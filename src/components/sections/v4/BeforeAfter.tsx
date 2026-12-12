"use client";

import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react/ssr";
import { useState, type ReactNode } from "react";

/**
 * The same screen, broken and fixed, with the visitor doing the reveal (home redesign row 8, built to
 * the approved mockup: a bare 16:10 frame, an ember divider and a 44px ember handle).
 *
 * The control is a real range input stretched over the frame at zero opacity, so pointer drag, touch
 * drag and arrow keys all come from the platform and the thumb is a genuine focus target, shown as an
 * outline on the frame. `touch-pan-y` keeps a vertical swipe scrolling the page.
 */
export function BeforeAfter({ before, after, label }: { before: ReactNode; after: ReactNode; label: string }) {
  const [pos, setPos] = useState(50);
  const [sweep, setSweep] = useState(false);

  return (
    <figure>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-line has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-accent">
        {/* After underneath at full size; before clipped to the divider, so nothing reflows as it moves. */}
        <div className="absolute inset-0">{after}</div>
        <div className={`absolute inset-0 ${sweep ? "motion-safe:transition-[clip-path] motion-safe:duration-200 motion-safe:ease-[var(--motion-ease)]" : ""}`} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {before}
        </div>

        <div aria-hidden className={`pointer-events-none absolute inset-0 ${sweep ? "motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[var(--motion-ease)]" : ""}`} style={{ transform: `translateX(${pos}%)` }}>
          <span className="absolute inset-y-0 -left-px w-[2px] bg-accent" />
          <span className="absolute top-1/2 left-0 grid size-11 -translate-x-1/2 -translate-y-1/2 grid-flow-col place-items-center rounded-[14px] bg-accent text-on-accent">
            <CaretLeftIcon weight="bold" className="size-4" />
            <CaretRightIcon weight="bold" className="-ml-1 size-4" />
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => {
            setSweep(false);
            setPos(Number(e.target.value));
          }}
          aria-label={label}
          aria-valuetext={`${pos} percent broken`}
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y appearance-none bg-transparent opacity-0"
        />
      </div>
      <figcaption className="mt-2 flex justify-between gap-3 text-sm">
        {[{ value: 100, caption: "Before: critical error" }, { value: 0, caption: "After: same site, working" }].map(({ value, caption }) => (
          <button
            key={value}
            type="button"
            aria-pressed={pos === value}
            className="min-h-11 cursor-pointer text-muted underline decoration-line-strong underline-offset-4 hover:text-text aria-pressed:text-accent-text"
            onClick={(event) => {
              setSweep(event.detail > 0);
              setPos(value);
            }}
          >
            {caption}
          </button>
        ))}
      </figcaption>
    </figure>
  );
}
