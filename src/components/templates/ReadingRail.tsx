"use client";

import { useEffect, useState } from "react";

/**
 * Where the reader is in a seven-section page, shown at the foot of the sticky conversion card.
 *
 * It reads the rendered `h2[id]` out of the DOM rather than taking a list of titles as a prop,
 * because the service page's sections are conditional: symptoms or who-it-is-for, guides only when
 * the service has any, the quote only when a real one exists, related only when the content lists
 * any. A prop would mean restating four conditions and seven strings beside the JSX that already
 * encodes them, and nothing in the build would catch the two drifting apart.
 *
 * ponytail: reads h2[id] from the DOM so the ticks cannot drift from the conditional sections. If a
 * template ever needs ticks that are not derived from headings, pass a list instead.
 *
 * It is aria-hidden and has no controls on purpose. A screen reader already has the real heading
 * outline, so this is orientation for sighted scroll-readers only, which keeps it out of the
 * landmark order and gives it no keyboard surface to get wrong.
 */
export function ReadingRail() {
  // One state object, written only from the observer. The headings are read from the DOM, so they
  // cannot be known until after mount, and filling them from the effect body instead would be the
  // cascading-render pattern react-hooks/set-state-in-effect exists to stop. An observer calls back
  // once on observe, so the first frame of ticks arrives from the same place every later one does.
  const [rail, setRail] = useState<{ headings: string[]; active: number }>({ headings: [], active: 0 });

  useEffect(() => {
    const found = Array.from(document.querySelectorAll<HTMLHeadingElement>("[data-rail-scope] h2[id]"));
    if (found.length < 3) return;
    const headings = found.map((h) => h.textContent ?? "");

    // The band's top edge: the header's measured height plus the same 2rem margin
    // `scroll-padding-top` reserves in globals.css, so a heading the browser has just scrolled into
    // place sits exactly at the edge rather than one the rail has already counted as passed.
    //
    // Measured and not written down. This was the literal `96`, commented "clears the 64px fixed
    // header", and the header has since become `--header-h` at 5rem: the number went stale in
    // silence and the rail began activating each heading 16px early. `offsetHeight` cannot drift
    // with the token and needs no unit parsing.
    const clearance = (document.querySelector("header")?.offsetHeight ?? 80) + 32;

    const io = new IntersectionObserver(
      () => {
        // Recompute from the destination so a jump into the middle of a section also selects it.
        let active = 0;
        for (let i = 1; i < found.length; i++) {
          if (found[i].getBoundingClientRect().top > window.innerHeight * 0.45) break;
          active = i;
        }
        setRail({ headings, active });
      },
      // Clears the fixed header and the margin scroll-padding-top already reserves. Read from
      // --header-h rather than restated as a literal: this was "96px for the 64px header" and the
      // header has since become 5rem, so the rail was activating a heading 16px before it cleared.
      { rootMargin: `-${clearance}px 0px -55% 0px`, threshold: [0, 1] },
    );
    found.forEach((h) => {
      io.observe(h);
      const section = h.closest("section");
      if (section) io.observe(section);
    });
    return () => io.disconnect();
  }, []);

  const { headings, active } = rail;
  if (headings.length < 3) return null;

  return (
    <div aria-hidden className="mt-5 border-t border-line pt-5">
      <div className="relative flex">
        {headings.map((h) => (
          <span key={h} className="flex-1 px-0.5"><span className="block h-0.5 rounded-full bg-line-strong" /></span>
        ))}
        <span
          className="absolute left-0 top-0 px-0.5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[var(--motion-ease)]"
          style={{ width: `${100 / headings.length}%`, transform: `translateX(${active * 100}%)` }}
        >
          <span className="block h-0.5 rounded-full bg-accent" />
        </span>
      </div>
      <p className="mt-3 text-sm text-muted">{headings[active]}</p>
    </div>
  );
}
