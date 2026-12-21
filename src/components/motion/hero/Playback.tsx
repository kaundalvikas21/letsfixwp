"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { easingCss } from "../tokens";

const glide = "cubic-bezier(.77,0,.175,1)";
// Every scene's first cue is at 160ms or later, so the opening was dead air after a page that had
// already waited for hydration. Shifting every cue by the earliest one keeps each scene's spacing.
const lead = 160;

function animatePart(part: SVGElement | HTMLElement) {
  const { effect, to, at, ms } = part.dataset;
  const timing = { delay: Math.max(0, Number(at) - lead), duration: Number(ms), fill: "both" as const };
  const animate = (frames: Keyframe[], easing = easingCss) =>
    part.animate(frames, { ...timing, easing });

  switch (effect) {
    case "line":
      return animate([
        { opacity: 0, transform: "scaleX(.01)" }, { opacity: 1, offset: .08 },
        { opacity: 1, transform: "scaleX(1)" },
      ], "linear");
    case "sweep":
      return animate([
        { opacity: 0, transform: "none" }, { opacity: 1, offset: .1 },
        { opacity: 1, offset: .86 }, { opacity: 0, transform: to },
      ], "linear");
    case "move":
      return animate([{ transform: "none" }, { transform: to }], glide);
    case "steady":
      return animate([{ transform: "none" }, { transform: to }], "linear");
    case "pulse":
      return animate([
        { opacity: 0 }, { opacity: 1, offset: .32 },
        { opacity: 1, offset: .62 }, { opacity: 0, transform: to ?? "none" },
      ], "linear");
    case "hide":
      return animate([{ opacity: 1 }, { opacity: 0 }]);
    case "draw":
      return animate([
        { opacity: 0, strokeDashoffset: "1" }, { opacity: 1, offset: .08 },
        { opacity: 1, strokeDashoffset: "0" },
      ], "linear");
    case "signal":
      // Only the short travelling highlights and pen strokes need SVG paint.
      return animate([
        { opacity: 0, strokeDashoffset: ".1" }, { opacity: 1, offset: .1 },
        { opacity: 1, offset: .86 }, { opacity: 0, strokeDashoffset: "-1" },
      ], "linear");
    default:
      return animate([{ opacity: 0, transform: to ?? "none" }, { opacity: 1, transform: "none" }]);
  }
}

// Only this player hydrates. Each route sends just its own SVG and timing marks.
export function Playback({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = root.current!;
    const art = host.querySelector("img")!;
    const layer = host.querySelector<HTMLElement>("[data-scene]")!;
    const replay = host.querySelector("button")!;
    const source = layer.querySelector("image");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let animations: Animation[] = [];
    let disposed = false;
    let loaded = false;
    let visible = false;
    let started = false;
    let pending: number | undefined;

    function reset() {
      animations.forEach(a => a.cancel());
      animations = [];
      art.style.opacity = "";
      layer.style.visibility = "hidden";
      replay.hidden = true;
    }

    function play() {
      if (disposed || reduced.matches || !loaded) return;
      started = true;
      animations.forEach(a => a.cancel());
      animations = Array.from(layer.querySelectorAll<SVGElement | HTMLElement>("[data-effect]"), animatePart);
      if (source) art.style.opacity = "0";
      layer.style.visibility = "visible";
      replay.hidden = false;
    }

    // Return to the original artwork before replay so the repaired state
    // never snaps straight back to a broken connection or an empty screen.
    function restart() {
      if (reduced.matches || animations.some(a => a.playState !== "finished")) return;
      const timing = { duration: 160, easing: easingCss, fill: "forwards" as const };
      const fade = layer.animate([{ opacity: 1 }, { opacity: 0 }], timing);
      animations.push(fade);
      if (source) animations.push(art.animate([{ opacity: 0 }, { opacity: 1 }], timing));
      fade.onfinish = play;
    }

    function begin() {
      pending = undefined;
      if (visible && !started) play();
    }

    function sync() {
      if (reduced.matches) {
        reset();
        started = false;
      } else if (visible && loaded && !started && pending === undefined) {
        // One frame, not an idle slot: this effect runs after hydration, and the idle
        // wait was the full 150ms timeout on every load. Recheck visibility on start.
        pending = requestAnimationFrame(begin);
      }
    }

    const observer = new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      const inView = entry.isIntersecting;
      for (const a of animations) {
        if (!inView && a.playState === "running") a.pause();
        else if (inView && a.playState === "paused") a.play();
      }
      // Wait for the lower half of the illustration on stacked phone layouts.
      const height = Math.min(entry.boundingClientRect.height, entry.rootBounds?.height ?? innerHeight);
      visible = inView && entry.intersectionRect.height >= height * .7;
      sync();
    }, { threshold: [0, .25, .5, .7, 1] });
    observer.observe(host);
    reduced.addEventListener("change", sync);
    replay.addEventListener("click", restart);

    // Reuse the decoded responsive candidate. Keep the
    // original visible until even the clipped moving pieces are ready.
    function ready() {
      loaded = true;
      sync();
    }
    function prepare() {
      if (disposed || !art.naturalWidth) return;
      if (!source) return ready();
      source.addEventListener("load", ready, { once: true });
      source.setAttribute("href", art.currentSrc);
    }
    if (art.hasAttribute("data-decoded")) prepare();
    else art.addEventListener("artready", prepare, { once: true });

    return () => {
      disposed = true;
      observer.disconnect();
      if (pending !== undefined) {
        cancelAnimationFrame(pending);
      }
      reduced.removeEventListener("change", sync);
      replay.removeEventListener("click", restart);
      art.removeEventListener("artready", prepare);
      source?.removeEventListener("load", ready);
      reset();
    };
  }, []);

  return (
    <div ref={root} className="relative mx-auto aspect-[3/2] w-full max-w-[30rem] md:max-w-none">
      {children}
      <button hidden type="button" aria-label="Replay illustration animation"
        className="absolute inset-0 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-accent" />
    </div>
  );
}
