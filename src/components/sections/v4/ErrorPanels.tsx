"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type ErrorPanel = {
  id: string;
  /** The error in two or three words, the only thing a closed panel shows. */
  name: string;
  /** Illustration paired with visible symptom text. */
  screen: ReactNode;
  openScreen: ReactNode;
  icon: ReactNode;
  /** The software's own words, set in mono because they are a quote, not our copy. */
  quote: string | null;
  /** Shown instead of the quote when the screen has no words on it at all. */
  symptom: string;
  cause: string;
};

// Shares the open panel takes against one each for the closed ones. Seven across the 1152px row
// leaves the closed panels about 115px, which is a sliver that still reads as a panel. The track is
// `fr`, so it followed the 1152 to 1200 container change without an edit. Four is the stacked figure:
// at 375 the same seven would leave closed rows 34px tall, under the 44px target the contract asks
// for, and squeeze the open one to 182px, which is too narrow to set an error message in.
const OPEN = 7;
const OPEN_STACKED = 4;

const track = (n: number, i: number, open: number) =>
  Array.from({ length: n }, (_, j) => `${j === i ? open : 1}fr`).join(" ");

/**
 * Four broken screens side by side. Click one and it opens; the rest stay as slivers, so the set
 * never stops being four things. Below md the same thing runs down the page instead of across it,
 * because a four-up row at 375 is neither a readable error message nor a 44px target.
 *
 * This replaced a pinned GSAP sticky-stack that scrolled the same four screens past the visitor one
 * at a time. The content is identical. The difference is that the visitor picks the screen that is
 * theirs instead of waiting for it, which is the point of the section, and the page gives back one of
 * its two pin budgets along with about 3000px of scroll.
 *
 * The grid leads the change. Labels become readable as soon as their panel has room.
 *
 * Each panel is one button with aria-expanded, stretched over the whole panel, the same shape the
 * plans rows use. Focus opens a panel as well as clicking it, so tabbing through the row reveals each
 * screen in turn.
 *
 * Contract rule 10 reserves animation for transform and opacity. A panel that opens has to animate
 * its width, so this is the section's recorded exception, the same shape as the accordion-height one
 * the FAQ holds: one property, on one element, four tracks wide, rather than a growth factor on each
 * of four children.
 */
export function ErrorPanels({ panels }: { panels: ErrorPanel[] }) {
  // The critical error, not the white screen: it is the screen the rest of the page already follows
  // through the fix and the result, and it opens the section with words rather than a white slab.
  const [active, setActive] = useState(panels.length > 1 ? 1 : 0);
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLUListElement>(null);
  const uid = useId();

  // The row is below the fold, so a plain mount animation would be over before anyone arrived.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ul
      ref={ref}
      style={
        {
          "--rows": track(panels.length, active, OPEN_STACKED),
          "--cols": track(panels.length, active, OPEN),
        } as CSSProperties
      }
      className="mt-10 grid h-[34rem] grid-cols-1 grid-rows-[var(--rows)] gap-2 md:mt-12 md:h-[30rem] md:grid-cols-[var(--cols)] md:grid-rows-1 md:gap-3 md:motion-safe:transition-[grid-template-columns] md:motion-safe:duration-[var(--motion-duration-small)] md:motion-safe:ease-[var(--motion-ease)]"
    >
      {panels.map((p, i) => {
        const open = i === active;
        const descId = `${uid}-${p.id}`;
        return (
          <li
            key={p.id}
            className={[
              "relative flex min-h-0 min-w-0 flex-col overflow-hidden rounded-[14px] border bg-surface-2",
              "transition-colors duration-300 ease-out",
              open ? "border-accent" : "border-line",
            ].join(" ")}
          >
            {/* One stretched button per panel: the whole panel is the target, its accessible name is
                just the screen's name, and the words below it are content rather than part of a
                label that would read out as a paragraph. */}
            <button
              type="button"
              aria-expanded={open}
              aria-controls={descId}
              // Hover opens it on a real pointer. Click stays for touch, where pointerenter only
              // fires on the tap anyway, and focus stays for the keyboard, so tabbing the row still
              // walks through the screens.
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="absolute inset-0 z-20 cursor-pointer rounded-[14px]"
            >
              <span className="sr-only">{p.name}</span>
            </button>

            <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden">
              <span
                aria-hidden
                data-collapsed={!open || undefined}
                className={`group/illustration block min-h-0 w-full flex-1 overflow-hidden ${open ? "" : "md:[&>img]:scale-[1.35] md:[&>img]:object-cover"}`}
              >
                {open && shown ? p.openScreen : p.screen}
              </span>
              {open && p.quote && (
                <span className="px-4 pb-3 text-center font-mono text-sm leading-snug text-text md:pb-5 md:text-base">
                  {p.quote}
                </span>
              )}
            </div>

            <span
              className={[
                // p-3 stacked, not p-4, and no floor on the height there: a closed row is 74px tall
                // at 375 and a 44px chip in 32px of padding is 76, which cut the chip in half.
                // md:items-center on both states, not just the closed one: the open panel used to
                // hang its chip from the top of a 112px strip while its neighbours centred theirs in
                // the same 112px, so the four marks sat on two different lines across the row.
                "pointer-events-none relative flex shrink-0 items-start gap-3 bg-bg p-3 md:items-center md:p-4",
                open ? "md:min-h-28" : "md:min-h-28 md:justify-center md:px-2",
              ].join(" ")}
            >
              {/* The same chip whichever state the panel is in, centred when the panel is a sliver
                  and the mark is all it has room to say. 14px, not the reference's circle: the
                  MASTER's shape lock is one radius for every chip, card and frame on the site. */}
              <span
                aria-hidden
                className="flex size-11 shrink-0 items-center justify-center rounded-[14px] border border-line-strong bg-scrim text-accent-text shadow-card backdrop-blur-[10px]"
              >
                {p.icon}
              </span>

              {/* Collapsed at md the words have nowhere to go, so the span is taken out of the flow
                  rather than left in the track at zero width: a zero-width box still wraps its text
                  one character per line, and that grew the strip on the white-screen panel from
                  112px to 432px of scrim over what is supposed to be a blank white screen. Absolute
                  also means it is not a flex item, so neither it nor the gap after it holds the chip
                  off the middle of the sliver. */}
              <span
                className={
                  open ? "min-w-0 flex-1" : "min-w-0 flex-1 md:absolute md:w-0 md:overflow-hidden"
                }
              >
                <span aria-hidden className="block overflow-hidden whitespace-nowrap font-display text-lg leading-tight font-extrabold tracking-[-0.03em] text-on-photo md:text-2xl">
                  {p.name}
                </span>
                <span id={descId} className={open ? "mt-1.5 block text-[15px] leading-relaxed text-on-photo" : "hidden"}>
                  {p.quote ? p.cause : `${p.symptom}. ${p.cause}`}
                </span>
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
