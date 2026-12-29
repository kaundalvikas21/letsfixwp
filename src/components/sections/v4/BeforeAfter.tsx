"use client";

import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { attachComparison } from "./compareMotion";
import styles from "./BeforeAfter.module.css";

type Props = {
  before: ReactNode;
  after: ReactNode;
  label: string;
  beforeLabel?: string;
  afterLabel?: string;
};

export function BeforeAfter({ before, after, label, beforeLabel = "Before", afterLabel = "After" }: Props) {
  const figure = useRef<HTMLElement>(null);
  const id = useId();
  useEffect(() => attachComparison(figure.current!), []);

  return (
    <figure ref={figure}>
      <div className={styles.frame}>
        {/* Keep both noninteractive views available to screen readers as the clip moves. */}
        <div id={`${id}-before`} className={styles.layer} style={{ clipPath: `url(#${id}-left)` }}>
          <div className={styles.layer} data-view="before">{before}</div>
        </div>
        <div id={`${id}-after`} className={styles.layer} style={{ clipPath: `url(#${id}-right)` }}>
          <div className={styles.layer} data-view="after">{after}</div>
        </div>
        <svg aria-hidden className={styles.overlay} viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <clipPath id={`${id}-left`} clipPathUnits="objectBoundingBox">
              <path transform="scale(.01)" d="M50 0 V100 H0 V0 Z" />
            </clipPath>
            <clipPath id={`${id}-right`} clipPathUnits="objectBoundingBox">
              <path transform="scale(.01)" d="M50 0 V100 H100 V0 Z" />
            </clipPath>
            {/* Horizontal motion smear with red and cyan samples on opposite sides. */}
            <filter id={`${id}-split`} colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation="0 0" edgeMode="duplicate" result="smear" />
              <feOffset in="smear" dx="0" />
              <feColorMatrix values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
              <feOffset in="smear" dx="0" />
              <feColorMatrix values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />
              <feBlend in2="red" mode="screen" />
            </filter>
          </defs>
          <path data-divider d="M50 0 V100" fill="none" stroke="var(--accent)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div aria-hidden className={styles.overlay} data-dots>
          {Array.from({ length: 36 }, (_, i) => <i key={i} />)}
        </div>
        <span data-handle aria-hidden className={styles.handle}>
          <CaretLeftIcon weight="bold" className="size-4" />
          <CaretRightIcon weight="bold" className="size-4" />
        </span>
        <input
          type="range" min={0} max={100} step="any" defaultValue={50}
          aria-label={label}
          aria-describedby={`${id}-before ${id}-after`}
          aria-valuetext={`${beforeLabel} 50%, ${afterLabel} 50%`}
          className={styles.range}
        />
      </div>
      <figcaption className="mt-2 flex justify-between gap-3 text-sm">
        {[beforeLabel, afterLabel].map((caption, index) => (
          <button key={index} type="button" aria-pressed={false}
            className="min-h-11 cursor-pointer text-left text-muted underline decoration-line-strong underline-offset-4 hover:text-text aria-pressed:text-accent-text last:text-right">
            {caption}
          </button>
        ))}
      </figcaption>
    </figure>
  );
}
