import { fixMark } from "./fix-mark";

// ImageResponse renders without the site's CSS, so keep these fills in sync with globals.css.
export const V4 = { bg: "#0c0c0e", text: "#f1f0ee", muted: "#a3a3ad", accent: "#ff5a36" } as const;

export function RasterMonogram({ width }: { width: number }) {
  return (
    <svg width={width} height={width} viewBox={fixMark.viewBox}>
      <path fill={V4.text} d={fixMark.cross} />
      <path fill={V4.accent} d={fixMark.wrench} />
    </svg>
  );
}
