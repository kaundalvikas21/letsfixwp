import { brand } from "@/config/brand";
import { fixMark } from "@/lib/fix-mark";
import { cn } from "@/lib/utils";

// The glass renderer uses only the alpha channel of the two overlapping paths.
export const monogramSvg = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fixMark.viewBox}"><path d="${fixMark.cross}"/><path d="${fixMark.wrench}"/></svg>`;

export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox={fixMark.viewBox} aria-hidden className={cn("fill-accent", className)}>
      <path d={fixMark.cross} />
      <path d={fixMark.wrench} />
    </svg>
  );
}

/** Keep the real x in the name for screen readers, selection and copy. */
export function Wordmark({ wrenchClass }: { wrenchClass?: string }) {
  const at = brand.name.indexOf("x");
  if (at === -1) return <>{brand.name}</>;

  return (
    <span role="img" aria-label={brand.name}>
      {brand.name.slice(0, at)}
      <span className="relative inline-block w-[0.64em] align-baseline">
        <span className="absolute bottom-0 opacity-0">{brand.name[at]}</span>
        {/* The 224-unit diagonal spans Bricolage's 0.527em x-height, with 16 units below the baseline. */}
        <svg
          viewBox={fixMark.viewBox}
          aria-hidden
          className="absolute bottom-[-0.038em] left-[0.026em] size-[0.602em] overflow-visible fill-current"
        >
          <path d={fixMark.cross} />
          {/* The open jaw is centred at (190, 66) in the 256-unit viewBox. */}
          <path className={cn("origin-[190px_66px] fill-accent", wrenchClass)} d={fixMark.wrench} />
        </svg>
      </span>
      {brand.name.slice(at + 1)}
    </span>
  );
}
