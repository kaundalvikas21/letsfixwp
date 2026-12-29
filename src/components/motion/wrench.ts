import { duration, easingCss, stagger } from "./tokens";

// The larger mark needs less travel. Wait for most of its 900ms rise before turning.
const turns = {
  load: { windup: -14, stop: 4, delay: stagger.step, duration: duration.standard },
  reveal: { windup: -10, stop: 3, delay: duration.smallUi, duration: duration.standard },
  hover: { windup: -8, stop: 4, delay: 0, duration: duration.smallUi },
};

/** Let a pull finish on pointer exit. Re-entry must never interrupt or stack turns. */
export function tightenWrench(mark: HTMLElement, trigger: keyof typeof turns) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hover = trigger === "hover";
  if (hover && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const wrench = mark.querySelector(".brand-wrench");
  if (!wrench?.animate || wrench.getAnimations().length) return;

  const turn = turns[trigger];
  return wrench.animate(
    [
      { transform: "rotate(0deg)", easing: hover ? "ease-out" : "ease-in-out" },
      { transform: `rotate(${turn.windup}deg)`, offset: 0.3, easing: "ease-in-out" },
      { transform: `rotate(${turn.stop}deg)`, offset: 0.72, easing: easingCss },
      { transform: "rotate(0deg)" },
    ],
    { duration: turn.duration * 1000, delay: turn.delay * 1000 },
  );
}
