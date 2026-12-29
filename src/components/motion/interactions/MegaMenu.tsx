"use client";

import { CaretDownIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { useId, useState } from "react";
import { BookLink, ChatButton } from "@/components/Cta";
import { cn } from "@/lib/utils";

export type MenuLink = { label: string; href: string };
export type MenuCategory = MenuLink & { links: MenuLink[] };

/**
 * The full-screen menu. All categories are immediately available, and
 * one category is open at a time: on a pointer it follows hover and focus, on a phone it is a
 * disclosure you tap. The panel is absolute at md and up, so an expansion never moves the category
 * list.
 *
 * Under 768px every category used to be expanded at once, on the reasoning that a phone has no hover.
 * That buried the six categories under 32 links: the list was 2,152px inside a 563px scroller, so the
 * navigation sat behind the sub-items of whichever category happened to be first. Phones now open
 * nothing until asked, which is why `touched` exists: it separates "nobody has chosen yet", where a
 * pointer still wants the first panel showing, from a real choice.
 */
export function MegaMenu({
  categories,
  support,
  onNavigate,
}: {
  categories: MenuCategory[];
  support: MenuLink[];
  onNavigate: () => void;
}) {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const id = useId();
  const choose = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  return (
    // One scroll area below Close on phones. A fixed footer can leave less
    // than a single row available for navigation in landscape.
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-y-contain md:contents">
      <nav
        aria-label="All pages"
        className="shrink-0 px-4 pb-10 md:flex-1 md:overflow-auto md:px-6"
      >
        <ul className="relative mx-auto max-w-5xl">
          {categories.map((c, i) => (
            <li
              key={c.href}
              onPointerEnter={(e) => e.pointerType === "mouse" && choose(i)}
              className="border-b border-line last:border-0 md:w-[52%] md:border-0 md:py-2"
            >
              {/* Phone: a disclosure, so all six categories fit on one screen until one is asked for. */}
              <button
                type="button"
                aria-expanded={i === active && touched}
                aria-controls={`${id}-${i}`}
                onClick={() => choose(i === active && touched ? -1 : i)}
                style={{ fontVariationSettings: '"opsz" 36' }}
                className="flex w-full items-center justify-between gap-4 py-4 text-left font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] md:hidden"
              >
                {c.label}
                <CaretDownIcon
                  weight="duotone"
                  aria-hidden
                  className={cn(
                    "size-6 shrink-0 text-accent-text transition-[rotate] duration-200 ease-out motion-reduce:transition-none",
                    i === active && touched && "rotate-180",
                  )}
                />
              </button>
              {/* Pointer: the category is a link, and hover or focus opens its panel beside it. */}
              <Link
                href={c.href}
                onClick={onNavigate}
                onFocus={() => choose(i)}
                style={{ fontVariationSettings: '"opsz" 48' }}
                className={cn(
                  "hidden font-display text-5xl leading-[1.05] font-extrabold tracking-[-0.04em] md:block",
                  i === active && "md:text-accent-text",
                )}
              >
                {c.label}
              </Link>
              <ul
                id={`${id}-${i}`}
                // Tabbing into the links keeps the row open; on a phone this re-selects the row that
                // is already open, which changes nothing.
                onFocus={() => choose(i)}
                className={cn(
                  "space-y-2 pb-4 md:absolute md:top-0 md:right-0 md:w-[44%] md:pb-0",
                  i === active
                    ? touched
                      ? "block"
                      : "hidden md:block"
                    : "hidden",
                )}
              >
                {/* The hub itself, which the heading links to on a pointer and cannot on a phone. */}
                <li className="md:hidden">
                  <Link
                    href={c.href}
                    onClick={onNavigate}
                    className="flex min-h-11 items-center font-semibold text-accent-text"
                  >
                    All {c.label.toLowerCase()}
                  </Link>
                </li>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={onNavigate}
                      className="flex min-h-11 items-center text-muted hover:text-text"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto shrink-0 border-t border-line px-4 py-4 md:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 md:flex-row md:items-center">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {support.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={onNavigate}
                  className="flex min-h-11 items-center text-[15px] text-muted hover:text-text"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* The pair needs 380px and its labels never wrap, so on a phone narrower than 412px
              `flex-1` squeezed CHAT to "lk to an engineer". Below md the row wraps instead, with
              `flex-auto` because a 0 basis never triggers a wrap. From md the buttons are
              `flex-none` and cannot shrink, so `md:flex-nowrap` is safe there: it holds the pair on
              one line beside the support links, and the links wrap instead. */}
          <div className="cta-row items-center gap-2 md:ml-auto md:flex-nowrap">
            <ChatButton
              location="menu"
              className="btn-secondary flex-auto md:flex-none"
              onClick={onNavigate}
            />
            <BookLink
              location="menu"
              className="btn-primary flex-auto md:flex-none"
              onClick={onNavigate}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
