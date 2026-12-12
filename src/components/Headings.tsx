import type { ReactNode } from "react";

type HeadingProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export function PageHeading({ id, className, children }: HeadingProps) {
  return (
    <h1 id={id} className={className}>
      <TitleLine>{children}</TitleLine>
    </h1>
  );
}

// CSS, not the reveal script: an h1 is the LCP element and must paint on the first frame.
export function TitleLine({ children, delay }: { children: ReactNode; delay?: number }) {
  return (
    <span className="hero-title-line">
      <span style={delay ? { animationDelay: `${delay}ms` } : undefined}>{children}</span>
    </span>
  );
}

export function SectionHeading({ id, className, children }: HeadingProps) {
  return (
    <h2 id={id} className={className} data-rv-target="child" data-rv-dir="clip">
      <span className="block">{children}</span>
    </h2>
  );
}
