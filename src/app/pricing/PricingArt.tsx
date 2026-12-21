"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Pricing.module.css";

type Scene = "quote" | "repair" | "cleanup" | "care";

export function PricingArt({ scene, children }: { scene: Scene; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const art = ref.current!;
    const image = art.querySelector("img")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !window.IntersectionObserver) return;

    // Observe each image separately. The whole card can enter before its
    // illustration clears the mobile action bar. On a short landscape
    // screen half of the banner may never fit between the fixed bars.
    const threshold = matchMedia("(max-height: 420px)").matches ? 0.25 : 0.5;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= threshold;
      start();
    }, { threshold, rootMargin: "-64px 0px -76px" });

    function disconnect() {
      observer.disconnect();
      image.removeEventListener("artready", start);
    }

    function start() {
      if (!visible || !image.hasAttribute("data-decoded") || reduced.matches) return;
      disconnect();
      art.dataset.play = "true";
    }

    function stop() {
      disconnect();
      art.dataset.play = "done";
    }

    observer.observe(art);
    image.addEventListener("artready", start);
    reduced.addEventListener("change", stop, { once: true });
    return () => {
      disconnect();
      reduced.removeEventListener("change", stop);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={styles[scene]}>
      {children}
      <span className={styles.effect} />
    </div>
  );
}
