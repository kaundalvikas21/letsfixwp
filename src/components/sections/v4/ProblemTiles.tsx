import { SectionHeading } from "@/components/Headings";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import SiteImage from "@/components/SiteImage";
import { getGuide, getService, matchIndex } from "@/content";
import { guideArt, heroArt, heroImagePath, type HeroScene } from "@/content/hero-art";
import { HUB_LABELS, nodeByPath, routes } from "@/config/routes";
import { urgencyIcon } from "@/components/templates/parts";
import { TileGrid, type Tile } from "@/components/motion/interactions/TileGrid";
import { FreeCheckForm } from "@/components/LeadForms";
import { Ph } from "@/components/Placeholder";
import { brand } from "@/config/brand";

const keyOf = (r: { serviceSlug: string; guideSlug?: string }) => `${r.serviceSlug}:${r.guideSlug ?? ""}`;

// Neighbouring guides can share a hero. Distinguish their symptoms in the grid
// with other illustrations from the same set, leaving page heroes unchanged.
const tileScenes: Partial<Record<string, HeroScene>> = {
  "php-fatal-error": "repair",
  "syntax-error": "code",
  "503-service-unavailable": "overload",
  "redirect-hack": "security",
  "theme-broken": "theme",
  "php-upgrade-broke-site": "developer",
};

const tiles: Tile[] = matchIndex.map((c) => {
  const service = getService(c.serviceSlug)!;
  const guide = c.guideSlug ? getGuide(c.guideSlug) : undefined;
  const critical = guide?.urgency === "critical";
  const scene = guide ? tileScenes[guide.slug] ?? guideArt(guide) : heroArt[service.id];
  const title = guide?.title ?? service.title;
  const symptom = (guide?.symptoms ?? service.symptoms)[0];
  // The urgency mark, on all three levels rather than only critical. Three shapes in the one accent,
  // so the rank is carried by form and never by hue. A service tile has no urgency of its own: it is
  // the family rather than one error, and giving it a mark would be inventing a field it does not have.
  const Mark = guide ? urgencyIcon[guide.urgency] : null;
  // The literal string WordPress prints, which the tile has never shown even though the matcher has
  // been scoring against it all along (matchIndex.head). It is the thing a visitor is staring at, so
  // it is the thing most likely to make them say "that one".
  //
  // Guarded, because schema.ts documents `title` as "the exact error phrase": on several guides the
  // title and errorText are the same sentence, and printing both would give the tile a duplicate line.
  const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
  const errorLine = guide?.errorText && !same(guide.errorText, title) ? guide.errorText : null;
  // What a family tile can say that an error tile cannot. Counted from content at build time, which
  // rule 8 makes the only kind of number allowed on screen.
  const family = !guide && service.guideSlugs.length > 0 ? service.guideSlugs.length : 0;
  return {
    key: keyOf(c),
    category: HUB_LABELS[routes.hub(service.hub)] ?? nodeByPath.get(routes.hub(service.hub))!.title,
    critical,
    node: (
      <a
        href={guide ? routes.guide(guide.slug) : service.path}
        className={`group flex h-full flex-col rounded-[14px] border border-line p-5 transition-[box-shadow,opacity] duration-200 hover:shadow-lift focus-visible:shadow-lift motion-reduce:transition-none ${
          critical ? "bg-surface-2" : "bg-surface"
        }`}
      >
        <span className="relative mb-4 flex justify-center">
          {Mark && <Mark weight="duotone" aria-hidden className="absolute left-0 top-0 size-5 text-accent-text" />}
          <SiteImage
            src={heroImagePath(scene)}
            alt=""
            width={1200}
            height={800}
            sizes="240px"
            className="h-40 w-60 max-w-[calc(100%-2.5rem)] object-contain transition-transform duration-300 ease-out group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:scale-100! motion-reduce:transition-none"
          />
          <ArrowUpRightIcon
            weight="duotone"
            className="absolute right-0 top-0 size-5 text-accent-text transition-[translate] duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 motion-reduce:transition-none motion-reduce:translate-none!"
            aria-hidden
          />
        </span>
        <span className="font-display text-lg leading-tight font-bold text-balance">{title}</span>
        {errorLine ? (
          <span className="mt-2 line-clamp-2 font-mono text-[13.5px] leading-snug text-muted transition-colors duration-200 group-hover:text-accent-text group-focus-visible:text-accent-text motion-reduce:transition-none">
            {errorLine}
          </span>
        ) : (
          <span className="mt-2 line-clamp-3 text-[15px] text-muted">
            {family ? `${family} errors in this family` : symptom}
          </span>
        )}
      </a>
    ),
  };
});

// Critical first, at every width: the brief asks for it in the single column, and it is the order the
// site uses everywhere else (emergency before everything). Sorting the data rather than reordering with
// CSS keeps the reading order and the tab order the same.
const ordered = [...tiles].sort((a, b) => Number(b.critical) - Number(a.critical));

const categories = [...new Set(ordered.map((t) => t.category))];

/**
 * Funnel stage three, the action: every problem we fix as a tile, searchable and filterable, each one
 * a link to the page about it. Server component; the search, the chips and the layout animation are an
 * isolated Motion island, and no GSAP goes near this tree.
 */
export function ProblemTiles() {
  return (
    <section aria-labelledby="pick-your-problem" className="reveal mx-auto max-w-page px-4 py-12 md:px-6 md:py-16">
      <SectionHeading
        id="pick-your-problem"
        className="max-w-[18ch] font-display text-[1.875rem] leading-[1.1] font-extrabold tracking-[-0.04em] [font-variation-settings:'opsz'_30] sm:text-5xl sm:[font-variation-settings:'opsz'_48]"
      >
        Pick your problem. We take it from there.
      </SectionHeading>
      <p className="mt-3 max-w-[60ch] text-muted">Each card opens the fix for that exact error.</p>
      <TileGrid tiles={ordered} categories={categories} />

      {/* Home redesign row 7: a box in the page, not a popup, for whoever cannot find their tile. */}
      <div className="mt-4 grid gap-5 rounded-[14px] border border-line-strong bg-accent-tint p-6 shadow-card min-[900px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] min-[900px]:items-center min-[900px]:px-8 min-[900px]:py-7">
        <div>
          <h3 className="font-display text-[26px] leading-[1.1] font-extrabold tracking-[-0.03em]">Not sure what&apos;s wrong?</h3>
          <p className="mt-2 text-muted">Tell us what you see. We&apos;ll check it and reply within <Ph text={brand.contact.checkReply} />.</p>
        </div>
        <div>
          <FreeCheckForm />
        </div>
      </div>
    </section>
  );
}
