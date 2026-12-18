import type { ReactNode } from "react";

// Animate the outer CSS box. Transforms on inner SVG groups cause Chromium
// to lay out their owning SVG on every frame, including the static artwork.
const canvas = {
  className: "absolute inset-0 size-full",
  viewBox: "0 0 300 200",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  fill: "none",
} as const;

export function Drawing({ children }: { children: ReactNode }) {
  return <svg {...canvas}>{children}</svg>;
}

// CSS translations use the rendered box rather than the 300 × 200 viewBox.
export function travel(x: number, y: number) {
  return `translate(${x / 3}%, ${y / 2}%)`;
}

type Cue = {
  at: number;
  ms?: number;
  effect?: "move" | "steady" | "pulse" | "show" | "hide";
  to?: string;
  x?: number;
  y?: number;
  children: ReactNode;
};

export function Cue({ at, ms = 350, effect = "show", to, x = 0, y = 0, children }: Cue) {
  return (
    <svg {...canvas} style={{ transformOrigin: `${x / 3}% ${y / 2}%` }}
      data-effect={effect} data-at={at} data-ms={ms} data-to={to}>
      <g transform={`translate(${x} ${y})`}>{children}</g>
    </svg>
  );
}

// Secondary details in a moving layer share its coordinate system.
export function Detail({ at, ms = 350, effect = "show", children }: Pick<Cue, "at" | "ms" | "children"> & {
  effect?: "pulse" | "show" | "hide";
}) {
  return <g data-effect={effect} data-at={at} data-ms={ms}>{children}</g>;
}

export const orange = "#ff5a36";
export const ink = "#292931";
export const paper = "#f5f3ef";

// Fill the remaining track from the current value, keeping the left edge fixed.
export function Progress({ x, y, filled, total, height, at, ms }: {
  x: number; y: number; filled: number; total: number; height: number; at: number; ms: number;
}) {
  return (
    <Cue x={x} y={y} at={at} ms={ms} effect="steady" to={`scaleX(${total / filled})`}>
      <rect width={filled} height={height} rx={height / 2} fill={orange} />
    </Cue>
  );
}

// Replace the exclamation inside a warning sign, preserving its silhouette.
export function Resolved({ x, y, at, size = 1 }: { x: number; y: number; at: number; size?: number }) {
  return (
    <Drawing><g transform={`translate(${x} ${y}) scale(${size})`}>
      <Detail at={at} ms={200}>
        <path d="M-4-25Q0-32 4-25L26 13Q30 20 21 20H-21Q-30 20-26 13Z" fill={orange} />
      </Detail>
      <Stroke d="M-10 3l7 7L10-4" color={ink} width={4} at={at + 120} ms={270} />
    </g></Drawing>
  );
}

type TraceProps = {
  d: string; at: number; ms?: number; color?: string; width?: number; signal?: boolean;
};

// Horizontal marks can be composited as small, rounded boxes. Reserve dashed
// SVG strokes for paths where a translation wouldn't follow the drawing.
export function Line({ x, y, length, at, ms = 500, color = orange, width = 3, signal }: Omit<TraceProps, "d"> & {
  x: number; y: number; length: number;
}) {
  const size = signal ? length / 10 + width : length + width;
  return <span data-effect={signal ? "sweep" : "line"} data-at={at} data-ms={ms}
    data-to={signal ? `translateX(${90 * length / size}%)` : undefined}
    className="absolute origin-left rounded-full"
    style={{
      left: `${(x - width / 2) / 3}%`, top: `${(y - width / 2) / 2}%`,
      width: `${size / 3}%`, height: `${width / 2}%`, backgroundColor: color,
    }} />;
}

export function Trace(props: TraceProps) {
  return <Drawing><Stroke {...props} /></Drawing>;
}

function Stroke({ d, at, ms = 500, color = orange, width = 3, signal = false }: TraceProps) {
  return <path d={d} pathLength="1" stroke={color} fill="none" strokeWidth={width}
    strokeDasharray={signal ? ".1 1.1" : "1"} data-effect={signal ? "signal" : "draw"}
    data-at={at} data-ms={ms} />;
}

export function Check({ x, y, at = 1350, r = 12 }: { x: number; y: number; at?: number; r?: number }) {
  return (
    <Cue x={x} y={y} at={at} to="translateY(2%) scale(.9)">
      <circle r={r} fill={orange} stroke={paper} strokeWidth="1.8" />
      <Stroke d="M-5 0l3.5 3.5L5.5-4" color={ink} width={2.6} at={at + 120} ms={270} />
    </Cue>
  );
}

export function Lights({ x, y, dx = 0, dy = 0, n = 3, r = 3, at = 180, color = paper }: {
  x: number; y: number; dx?: number; dy?: number; n?: number; r?: number; at?: number; color?: string;
}) {
  return <Drawing>{Array.from({ length: n }, (_, i) =>
    <Detail key={i} effect="pulse" at={at + i * 110}>
      <circle cx={x + i * dx} cy={y + i * dy} r={r} fill={color} />
    </Detail>)}</Drawing>;
}

// Keep the rest of the bitmap still while releasing a plug, parcel or tool.
// There is one illustration per masthead. Each cut uses its scene as the ID.
export function Cut({ id, hole }: { id: string; hole: string }) {
  return <Drawing>
    <defs>
      <image id={`art-${id}`} width="300" height="200" />
      <clipPath id={`base-${id}`}>
        <path clipRule="evenodd" d={`M0 0H300V200H0Z ${hole}`} />
      </clipPath>
    </defs>
    <use href={`#art-${id}`} clipPath={`url(#base-${id})`} />
  </Drawing>;
}

export function Piece({ id, path, name = "piece" }: { id: string; path: string; name?: string }) {
  return <>
    <clipPath id={`${name}-${id}`}><path d={path} /></clipPath>
    <use href={`#art-${id}`} clipPath={`url(#${name}-${id})`} />
  </>;
}
