import { Fragment } from "react";

/**
 * Text with its `[bracketed]` parts marked the way the approved mockup marks content still to come: a
 * dashed underline. Every bracketed value comes from a `confirm()` field in brand.ts, so a production
 * deploy fails while any of them is still on the page.
 */
export function Ph({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, i) =>
        /^\[.*\]$/.test(part) ? (
          <span key={i} className="border-b border-dashed border-current">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
