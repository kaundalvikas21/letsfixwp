"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { easingCss } from "@/components/motion/tokens";
import styles from "./CityHero.module.css";

// Most of the roads are in the lower third of the artwork.
const visibleFraction = 0.75;

// Sample once at equal distances. Each spark is 100 map units square, so its
// percentage translations track the road even when the responsive crop changes.
function travel(road: string) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", road);
  const length = path.getTotalLength();
  // Follow tight corners with chords no longer than eight artwork pixels.
  const steps = Math.ceil(length / 8);
  const frames = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const { x, y } = path.getPointAtLength(length * t);
    return {
      transform: `translate(${x}%, ${y}%)`,
      opacity: Math.min(1, t * 9, (1 - t) * 9),
    };
  });
  // Keep a similar speed across the different routes.
  return { frames, duration: Math.min(900, Math.max(600, length * 1.5)) };
}

type Props = { children: ReactNode; road: string; pin: [number, number] };

export function CityMapEntrance({ children, road, pin }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current!;
    const image = host.querySelector("img")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !window.IntersectionObserver || !host.animate) return;

    let visible = false;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= visibleFraction;
      start();
    }, { threshold: visibleFraction });

    function stopWatching() {
      observer.disconnect();
      image.removeEventListener("artready", start);
    }

    function start() {
      if (started || !visible || !image.hasAttribute("data-decoded") || reduced.matches) return;
      started = true;
      stopWatching();
      host.dataset.settled = "true";
      const { frames, duration } = travel(road);
      const delay = 80;
      host.querySelectorAll("[data-spark]").forEach((spark, i) => {
        spark.animate(frames, { delay: delay + i * 14, duration, easing: "linear" });
      });

      // Hand off to the pin as the light disappears behind the office.
      host.querySelector("[data-pin]")!.animate([
        { transform: "scale(.95)", opacity: 0 },
        { opacity: 1, offset: .4 },
        { transform: "scale(2.8)", opacity: 0 },
      ], { delay: delay + duration - 40, duration: 500, easing: easingCss });
    }

    function settle() {
      stopWatching();
      host.dataset.settled = "true";
      host.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
    }

    observer.observe(host);
    image.addEventListener("artready", start);
    reduced.addEventListener("change", settle, { once: true });
    return () => {
      stopWatching();
      reduced.removeEventListener("change", settle);
    };
  }, [road]);

  return (
    <div ref={root} className={styles.backdrop} aria-hidden="true">
      <div className={styles.scene}>
        {children}
        <span className={styles.spark} data-spark />
        <span className={styles.spark} data-spark />
        <span className={styles.arrival} data-pin style={{ left: `${pin[0] / 1774 * 100}%`, top: `${pin[1] / 887 * 100}%` }} />
      </div>
    </div>
  );
}
