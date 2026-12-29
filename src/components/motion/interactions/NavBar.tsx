"use client";

import { MotionFeatures } from "../MotionFeatures";
import { ArrowUpIcon } from "@phosphor-icons/react/ssr";
import { animate, AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookLink, CallLink, WhatsAppLink } from "@/components/Cta";
import { Wordmark } from "@/components/Logo";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { brand } from "@/config/brand";
import { routes } from "@/config/routes";
import { CommandPalette } from "@/components/sections/v4/CommandPalette";
import { actionBarRevealVh, duration, easing } from "../tokens";
import { tightenWrench } from "../wrench";
import { MegaMenu, type MenuCategory, type MenuLink } from "./MegaMenu";

/**
 * Two rules: level on the button that opens the menu, crossed on the one that closes it. They do not
 * morph into each other, because the full-screen menu covers the trigger the moment it opens and an
 * animated trigger would animate where nobody is looking.
 */
const Rules = ({ crossed = false }: { crossed?: boolean }) => (
  <span aria-hidden className="relative block h-3 w-4">
    <span className={`absolute inset-x-0 top-[2px] h-[2px] rounded-[14px] bg-current ${crossed ? "translate-y-[3px] rotate-45" : ""}`} />
    <span className={`absolute inset-x-0 bottom-[2px] h-[2px] rounded-[14px] bg-current ${crossed ? "-translate-y-[3px] -rotate-45" : ""}`} />
  </span>
);

function MarkLink({ onClick, intro = false }: { onClick?: () => void; intro?: boolean }) {
  const link = useRef<HTMLAnchorElement>(null);

  // Start once after hydration, only for the persistent header, never when opening the menu.
  useEffect(() => {
    if (!intro || !link.current) return;
    const turn = tightenWrench(link.current, "load");
    return () => turn?.cancel();
  }, [intro]);

  return (
    <Link
      ref={link}
      href={routes.home}
      onClick={onClick}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") tightenWrench(event.currentTarget, "hover");
      }}
      className="group relative flex h-11 shrink-0 items-center font-display whitespace-nowrap text-[1.9rem] font-[780] tracking-[-0.032em] [font-variation-settings:'opsz'_32]"
    >
      <Wordmark wrenchClass="brand-wrench" />
      {/* The underline appears on hover and keyboard focus. */}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-1.5 h-[2px] origin-left scale-x-0 bg-accent transition-[scale] duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
      />
    </Link>
  );
}

/**
 * The bar, the menu it opens and the bottom action bar.
 * `useScroll` reads the scroll position without a scroll listener.
 * The bar carries no link list, so every page is reached through the menu.
 */
export function NavBar({ categories, support }: { categories: MenuCategory[]; support: MenuLink[] }) {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  // No bottom bar on /contact/: its BOOK already points here, so the bar would sit a no-op button and a
  // second chat trigger on top of the one form the page exists for. `data-action-bar` on the header is
  // what globals.css reserves the bar's space from, so the space goes with it. The header renders on
  // every route and never unmounts, so the reservation does not flicker when the mega menu opens.
  // routes.contact carries the trailing slash next.config sets; compared both ways so a pathname
  // without one cannot put the bar back.
  const path = usePathname();
  const actionBar = path !== routes.contact && `${path}/` !== routes.contact;

  // 8px of scroll is the switch: transparent over the hero, --bg at 90% with blur after that. The
  // backdrop is its own layer, so there is no state and no scroll listener.
  //
  // It arrives rather than fading in, which is the reference's `sticky-menu` keyframe put on the
  // thing that actually appears. Its own header slides from `top: -50%` when it becomes sticky;
  // ours is fixed from the first pixel and never leaves, so there is no bar to slide, only this
  // panel. `top` would be wrong here anyway: it is not compositor-animatable, so it would relayout
  // a full-width fixed overlay every frame at first paint on all 99 routes, and contract rule 10
  // allows transform and opacity only. At rest the panel sits exactly one bar above the viewport,
  // so it is never caught half-drawn across the type. The spring is the site's one spring, so an
  // 8px switch reads as a slide and a settle rather than a snap.
  //
  // `-100%` of the panel's own height and not a pixel count. This was `-64`, commented "the bar's
  // own height", and the bar has since become `--header-h` at 5rem: the panel then rested 16px
  // inside the viewport and its `border-b` drew a hairline sliding down the page, which is exactly
  // what the paragraph above says cannot happen. A percentage is the height, whatever the token
  // says. The spring still runs on a number, 0 to 1, because `useSpring` has no physics for a
  // string; the percentage is mapped after it settles.
  //
  // What it communicates: the page has left the hero, and this is now a surface over content.
  const reduce = useReducedMotion();
  const backdrop = useTransform(scrollY, [0, 8], [0, 1]);
  const settle = useSpring(useTransform(scrollY, [0, 8], [0, 1]), { stiffness: 100, damping: 20 });
  const slide = useTransform(settle, (v) => `${(v - 1) * 100}%`);

  // The bar waits for the reader to leave the first screen. Until then the hero's own CTA is on
  // screen and the bar would be the same words a second time, sitting on top of them: the state the
  // owner reported from a phone. `useMotionValueEvent` rather than a scroll listener, which is the
  // same reading of `scrollY` the backdrop above already subscribes to, and the state flips at most
  // twice per visit because it is a boolean and not a position.
  const [pastFirstScreen, setPastFirstScreen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setPastFirstScreen(v > window.innerHeight * actionBarRevealVh));

  const close = () => setOpen(false);

  // Back to top. Motion drives the scroll rather than `behavior: "smooth"`, so its curve and its
  // length are ours, and the length follows the distance: about half a second for a screen, capped at
  // 1.1s for the longest page, so it neither snaps nor drags. Any wheel, touch or key stops it where it
  // is instead of fighting the reader. Reduced motion jumps. Focus then lands on <main>, so a keyboard
  // user continues from the top of the page and not from a button that has just gone away.
  const toTop = () => {
    const from = window.scrollY;
    const land = () => document.getElementById("main")?.focus({ preventScroll: true });
    if (reduce || from < 2) {
      window.scrollTo(0, 0);
      land();
      return;
    }
    const off = new AbortController();
    const run = animate(from, 0, {
      duration: Math.min(1.1, 0.45 + from / 12000),
      // In-out, not the site's ease-out: that curve starts at full speed, which from 6000px down
      // moved the page 550px in the first frame and read as a jolt. This one starts and lands soft.
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => window.scrollTo(0, v),
      onComplete: () => {
        off.abort();
        land();
      },
    });
    const stop = () => {
      run.stop();
      off.abort();
    };
    for (const e of ["wheel", "touchstart", "keydown"]) window.addEventListener(e, stop, { passive: true, signal: off.signal });
  };

  return (
    // `m` renders nothing outside a feature set, so this boundary is required, not packaging.
    <MotionFeatures>
      <Dialog open={open} onOpenChange={setOpen}>
        <header data-action-bar={actionBar ? "" : undefined} className="fixed inset-x-0 top-0 z-40 h-[var(--header-h)]">
          <m.div aria-hidden style={{ opacity: backdrop, y: reduce ? 0 : slide }} className="nav-blur absolute inset-0 border-b border-line" />
          <div className="relative mx-auto flex h-[var(--header-h)] w-full max-w-page items-center gap-2 px-4 md:px-6">
            <MarkLink intro />
            {/* The search sits beside the mark and takes the spare width from 900px, as in the mockup;
                below that it is an icon at the right with the menu. */}
            <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-2 min-[900px]:ml-4">
              <span className="contents min-[900px]:mr-auto min-[900px]:flex min-[900px]:min-w-0 min-[900px]:flex-1">
                <CommandPalette />
              </span>
              {/* The two direct channels beside BOOK (home redesign row 3). The number prints only
                  from xl, where it fits beside the search label; WhatsApp from lg. Under 768px the
                  bottom bar carries all three, so the bar does not show them twice. */}
              <CallLink location="nav" number className="hidden min-h-11 shrink-0 items-center gap-2 px-2 font-semibold whitespace-nowrap text-text hover:text-accent-text xl:inline-flex" />
              <WhatsAppLink location="nav" className="btn-secondary hidden shrink-0 gap-2 lg:inline-flex" />
              <BookLink location="nav" className="btn-primary hidden shrink-0 md:inline-flex" />
              {/* Under 360px the 30px mark, the search icon and a worded Menu button do not fit the
                  288px between the gutters, and the button was being squeezed. There it is an icon
                  button, with "Menu" kept as its accessible name. shrink-0 so it is never squeezed. */}
              <DialogTrigger className="btn-secondary shrink-0 gap-2.5 max-[359px]:w-11 max-[359px]:px-0">
                <Rules />
                <span className="max-[359px]:sr-only">Menu</span>
              </DialogTrigger>
            </div>
          </div>
        </header>

        <DialogContent
          showCloseButton={false}
          className="inset-0 top-0 left-0 flex h-dvh w-full max-w-none translate-x-0 flex-col rounded-none border-0 bg-bg p-0 shadow-none motion-safe:data-[state=open]:animate-[fade-in_160ms_ease-out]"
        >
          <DialogTitle className="sr-only">Menu</DialogTitle>
          <DialogDescription className="sr-only">Everything on the site, by what has gone wrong</DialogDescription>
          <div className="mx-auto flex h-[var(--header-h)] w-full max-w-page shrink-0 items-center gap-2 px-4 md:px-6">
            <MarkLink onClick={close} />
            <button type="button" onClick={close} className="btn-secondary ml-auto gap-2.5">
              <Rules crossed />
              Close
            </button>
          </div>
          <MegaMenu categories={categories} support={support} onNavigate={close} />
        </DialogContent>

        <AnimatePresence>
          {actionBar && !open && pastFirstScreen && (
            // A landmark, so the bar is not page content sitting outside one (axe: region).
            //
            // It arrives from under the fold on its own height, so the travel is right at any text
            // size and is a transform, which is all rule 10 allows. Reduced motion cross-fades in
            // place: the arrival is information, not decoration, so it still happens.
            <m.nav
              key="action-bar"
              aria-label="Quick actions"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: "100%" }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: "100%" }}
              transition={{ duration: reduce ? 0 : duration.smallUi, ease: [...easing] }}
              className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
            >
              {/* One bar at every width (home redesign row 10): it replaced the floating chat button
                  and the quote pill. The line is the fixed-price claim, so it waits on that claim. */}
              <div className="mx-auto flex max-w-page items-center gap-2 px-4 md:px-6">
                <p className="mr-auto hidden font-semibold md:block">
                  Site down?{brand.claims.fixedPrice && <span className="text-muted"> Fixed price before we start.</span>}
                </p>
                <BookLink location="bottom-bar" className="btn-primary h-12 flex-1 md:h-11 md:flex-none" />
                <WhatsAppLink location="bottom-bar" labelClass="sr-only min-[420px]:not-sr-only" className="btn-secondary h-12 gap-2 px-3.5 md:h-11 min-[420px]:px-4" />
                <CallLink location="bottom-bar" labelClass="sr-only min-[420px]:not-sr-only" className="btn-secondary h-12 gap-2 px-3.5 md:h-11 min-[420px]:px-4" />
              </div>
            </m.nav>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!open && pastFirstScreen && (
            // Same switch as the bar, so it appears after the first screen and never over the hero.
            // Bottom right, clear of the bar where there is one (the bar is 73px plus the safe area).
            <m.button
              key="to-top"
              type="button"
              aria-label="Back to top"
              onClick={toTop}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
              transition={{ duration: reduce ? 0 : duration.smallUi, ease: [...easing] }}
              className={`fixed right-4 z-40 grid size-12 cursor-pointer place-items-center rounded-[14px] border border-line-strong bg-surface text-text shadow-lift transition-colors duration-150 hover:text-accent-text md:right-6 md:size-11 ${
                actionBar ? "bottom-[calc(5.5rem+env(safe-area-inset-bottom))]" : "bottom-[calc(1.5rem+env(safe-area-inset-bottom))]"
              }`}
            >
              <ArrowUpIcon weight="bold" className="size-5" aria-hidden />
            </m.button>
          )}
        </AnimatePresence>
      </Dialog>
    </MotionFeatures>
  );
}
