"use client";

import { m, motionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Children, useCallback, useEffect, useMemo, useRef, type ReactNode } from "react";
import { MotionFeatures } from "../MotionFeatures";
import { stackScaleStep } from "../tokens";

/** Where the stack switches on. Below it the section shows its numbered list instead. */
const WIDE = "(min-width: 900px)";

/**
 * Stacking cards, as in the approved home mockup (after 21st.dev's uilayout stacking-card, without its
 * Lenis, per-card colours or photo zoom). Each card sticks 52px lower than the one before, so every
 * covered card keeps its number and title in view, and all five titles are on screen together at the
 * end. A card settles back 2.5% for each later card, in proportion to how far that card has travelled
 * onto the stack.
 *
 * Read from Motion's `scrollY` rather than a scroll listener (contract rule 10); the measurement is the
 * mockup's: a card's progress is how far it still is from its own sticky top, over its own height.
 * Reduced motion keeps the stack and drops the scale. The children are server-rendered card bodies.
 */
export function StackCards({ label, children }: { label: string; children: ReactNode }) {
  const items = Children.toArray(children);
  const cardCount = items.length;
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const scales = useMemo(() => Array.from({ length: cardCount }, () => motionValue(1)), [cardCount]);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  const update = useCallback(() => {
    if (reduce || !window.matchMedia(WIDE).matches) {
      for (const s of scales) s.set(1);
      return;
    }
    const progress = cards.current.map((c) => {
      if (!c) return 0;
      const stickyTop = parseFloat(getComputedStyle(c).top);
      return Math.min(1, Math.max(0, 1 - (c.getBoundingClientRect().top - stickyTop) / c.offsetHeight));
    });
    scales.forEach((s, i) => s.set(1 - stackScaleStep * progress.slice(i + 1).reduce((a, b) => a + b, 0)));
  }, [reduce, scales]);

  useMotionValueEvent(scrollY, "change", update);
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  return (
    <MotionFeatures>
      <ol aria-label={label} className="mt-8 hidden min-[900px]:block">
        {items.map((child, i) => (
          <m.li
            key={i}
            ref={(el: HTMLLIElement | null) => {
              cards.current[i] = el;
            }}
            style={{ scale: scales[i], ["--i" as string]: i }}
            className={`sticky top-[calc(var(--header-h)+1.25rem+var(--i)*52px)] mt-[18vh] grid h-[340px] origin-top grid-rows-[52px_minmax(0,1fr)] rounded-[14px] border px-7 pb-7 shadow-[var(--shadow-card),0_-12px_28px_rgb(0_0_0/0.4)] first:mt-0 [@media(max-height:740px)]:top-[calc(var(--header-h)+0.75rem+var(--i)*44px)] [@media(max-height:740px)]:h-[300px] [@media(max-height:740px)]:grid-rows-[44px_minmax(0,1fr)] ${
              i % 2 ? "bg-surface-2" : "bg-surface"
            } ${i === cardCount - 1 ? "border-accent" : "border-line-strong"}`}
          >
            {child}
          </m.li>
        ))}
      </ol>
    </MotionFeatures>
  );
}
