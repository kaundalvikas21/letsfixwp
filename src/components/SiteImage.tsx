import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { ComponentProps } from "react";
import { preload as preloadResource } from "react-dom";

// Server only. Send the browser just this image's candidates, never the whole
// catalogue. A new asset still renders from the original before the next build.
const file = join(process.cwd(), "public/responsive/images.json");
const sources: Record<string, { srcSet: string; avif?: string }> =
  existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};

type Props = ComponentProps<"img"> & {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  fill?: boolean;
};

export default function SiteImage({ src, alt, fill, preload, sizes, style, ...props }: Props) {
  const { srcSet, avif } = sources[src] ?? {};
  // React automatically preloads high-priority img tags, except inside a
  // picture. Match the source exactly so the preload and paint share a request.
  // A browser without AVIF skips this preload and finds the WebP set on the img.
  if (avif && preload) {
    preloadResource(src, { as: "image", type: "image/avif", imageSrcSet: avif, imageSizes: sizes, fetchPriority: "high" });
  }
  // eslint-disable-next-line @next/next/no-img-element -- pre-encoded by scripts/prepare-images.mjs
  const image = <img
    key={src}
    alt={alt}
    loading={preload ? "eager" : "lazy"}
    fetchPriority={preload ? "high" : undefined}
    decoding="async"
    data-site-image=""
    suppressHydrationWarning
    style={fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : style}
    {...props}
    sizes={sizes}
    srcSet={srcSet}
    src={src}
  />;
  if (!avif) return image;
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      {image}
    </picture>
  );
}
