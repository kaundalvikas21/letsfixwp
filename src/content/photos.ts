/**
 * The photographs still in use, from public/site_images/.
 * Use one with <Photo id="..." /> (src/components/Photo.tsx).
 *
 * tone tells you whether a frame suits the active direction:
 *   daylight: daylight frames
 *   mono:     black and white, neutral, fine anywhere
 *   dark:     lit after hours
 *   red:      strong red in frame; keep off pages with a color lock
 * focus is the object-position that keeps the subject in frame when the box crops the photo.
 */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  tone: "daylight" | "mono" | "dark" | "red";
  focus?: string;
};

export const photos = {
  cables: {
    src: "/site_images/services/cables.jpg", width: 1600, height: 1000, tone: "mono",
    alt: "Network patch panel with numbered ports and grey cables, in black and white",
  },
  "hero-background": {
    src: "/site_images/hero-background.png", width: 1774, height: 522, tone: "dark",
    alt: "A developer at night at a two-monitor desk, a WordPress site open in a code editor, warm lamplight behind",
  },
} as const satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;
