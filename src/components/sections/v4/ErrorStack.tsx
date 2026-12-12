import { SectionHeading } from "@/components/Headings";
import { BrowserIcon, DatabaseIcon, ShieldWarningIcon, WarningOctagonIcon } from "@phosphor-icons/react/ssr";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { BookLink } from "@/components/Cta";
import { getGuide } from "@/content";
import { ErrorPanels, type ErrorPanel } from "./ErrorPanels";
import motion from "./ErrorIllustration.module.css";

// What you see, in the software's own words. These are quotes of WordPress and Chrome, not our copy,
// which is why they are the only mono text here. The white screen has no words at all, so its line is
// the guide's first symptom instead, set in the body face.
// What it usually means is each guide's most likely cause, so this section cannot drift from the guide.
// One icon per screen, from Phosphor, the site's one icon family: four identical warning triangles
// would carry no information in the one place a closed panel has room for a mark and a name.
const CARDS = [
  { slug: "white-screen-of-death", name: "White screen", quote: null, Icon: BrowserIcon },
  {
    slug: "critical-error-on-this-website",
    name: "Critical error",
    quote: "There has been a critical error on this website.",
    Icon: WarningOctagonIcon,
  },
  {
    slug: "error-establishing-database-connection",
    name: "Database error",
    quote: "Error establishing a database connection",
    Icon: DatabaseIcon,
  },
  { slug: "google-deceptive-site-warning", name: "Deceptive site", quote: "Deceptive site ahead", Icon: ShieldWarningIcon },
] as const;

const panels: ErrorPanel[] = CARDS.map(({ slug, name, quote, Icon }) => {
  const guide = getGuide(slug)!;
  const asset = `illustrations/sound-familiar/${slug}.svg`;
  return {
    id: slug,
    name,
    quote,
    symptom: guide.symptoms[0],
    cause: guide.likelyCauses[0].text,
    icon: <Icon weight="duotone" className="size-5" />,
    // Only these four repository-owned SVGs are inlined so CSS can reach their moving parts.
    openScreen: (
      <span
        className={motion.scene}
        dangerouslySetInnerHTML={{ __html: readFileSync(join(process.cwd(), "public", asset), "utf8") }}
      />
    ),
    screen: (
      <Image
        src={`/${asset}`}
        alt=""
        width={480}
        height={224}
        unoptimized
        className={`h-full w-full object-contain ${
          {
            "white-screen-of-death": "",
            "critical-error-on-this-website": "md:group-data-collapsed/illustration:object-[69%_center]",
            "error-establishing-database-connection": "md:group-data-collapsed/illustration:object-[76%_center]",
            "google-deceptive-site-warning": "md:group-data-collapsed/illustration:object-[32%_center]",
          }[slug]
        }`}
      />
    ),
  };
});

/**
 * Funnel stage one, the break: the four screens people actually arrive with, side by side, with the
 * one you pick opened and the rest still legible as slivers.
 *
 * This used to be a pinned GSAP sticky-stack that scrolled the same four screens past the visitor one
 * at a time. Same content, but the visitor now picks the screen that is theirs instead of scrolling
 * until it appears, which also returns one of the page's two pin budgets and about 3400px of height.
 */
export function ErrorStack() {
  return (
    <section aria-labelledby="sound-familiar" className="reveal mx-auto max-w-page px-4 py-12 md:px-6 md:py-16">
      {/* The ask sits on the heading's line, at the far end of the spine, rather than under the row.
          The heading ran the full width with nothing beside it, and the question only makes sense
          once you have seen the screens, so below md it stays in reading order: heading, ask,
          screens. On one line from md up, both blocks sharing a bottom edge. */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <SectionHeading
          id="sound-familiar"
          className="font-display text-[1.875rem] leading-[1.1] font-extrabold tracking-[-0.04em] [font-variation-settings:'opsz'_30] sm:text-5xl sm:[font-variation-settings:'opsz'_48]"
        >
          Sound familiar?
        </SectionHeading>

        <div className="flex shrink-0 flex-wrap items-center gap-4">
          <p className="text-lg">Seeing one of these?</p>
          <BookLink location="home:error-stack" className="btn-primary" />
        </div>
      </div>

      <ErrorPanels panels={panels} />
    </section>
  );
}
