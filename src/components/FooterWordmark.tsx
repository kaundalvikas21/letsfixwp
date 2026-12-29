"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Wordmark } from "@/components/Logo";
import { Reveal } from "@/components/motion";
import { tightenWrench } from "@/components/motion/wrench";

/**
 * The footer wordmark, re-armed on every navigation.
 *
 * **Why this needs to exist at all.** `SiteFooter` is a sibling of `<main>` in the root layout, so
 * Next keeps the same DOM node across a soft navigation: nothing remounts, and the reveal engine
 * has already run and called `io.unobserve` on it. The mark therefore animated on whichever page
 * the visitor landed on and never again, however many routes they then clicked through.
 *
 * `key={pathname}` is the whole fix. A changed key makes React throw the old element away and
 * build a new one, which is a node the engine has never seen, so it is scanned, observed and
 * animated again. The engine's `seen` WeakSet keys off the node itself, so a fresh node is fresh to
 * it with no bookkeeping to reset.
 *
 * **It stays `once` within a page.** Brief rule 2 is that nothing replays when you scroll back up,
 * and this does not: the only thing that re-arms it is a route change. The alternative,
 * `once={false}`, would also have replayed it every time the footer scrolled back into view on a
 * single page, which is the behaviour the rule exists to prevent.
 *
 * The second half of the fix is in `app/layout.tsx`: the engine's `MutationObserver` watched `#main`
 * only, so a new node in the footer went unnoticed. It now watches the footer as well.
 *
 * The wrench scales with the letters. The footer already names the business above this decorative copy.
 *
 * This is the only client code in the footer, and it costs almost nothing: `usePathname` is already
 * in the bundle on every route because `StickyCTA` in `SiteShell` uses it.
 */
export function FooterWordmark() {
  const pathname = usePathname();
  const mark = useRef<HTMLSpanElement>(null);

  // Use the start of the actual clip animation, including on soft navigations.
  useEffect(() => {
    const node = mark.current;
    if (!node) return;
    let turn: Animation | undefined;
    const reveal = () => {
      turn = tightenWrench(node, "reveal");
    };
    node.addEventListener("wordmarkreveal", reveal, { once: true });
    return () => {
      node.removeEventListener("wordmarkreveal", reveal);
      turn?.cancel();
    };
  }, [pathname]);

  return (
    <Reveal key={pathname} as="div" direction="clip" duration={900} className="mt-12 overflow-hidden md:mt-20">
      <span
        ref={mark}
        aria-hidden
        className="brand-wordmark pt-[0.12em]"
        onPointerEnter={(event) => {
          if (event.pointerType === "touch" || getComputedStyle(event.currentTarget).opacity === "0") return;
          tightenWrench(event.currentTarget, "hover");
        }}
      >
        <Wordmark wrenchClass="brand-wrench" />
      </span>
    </Reveal>
  );
}
