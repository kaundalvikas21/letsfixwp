import { SectionHeading } from "@/components/Headings";
import type { Metadata } from "next";
import { BookLink, ChatButton } from "@/components/Cta";
import { aboutLd, JsonLd, nodeCrumbs } from "@/components/JsonLd";
import { HoverFill } from "@/components/HoverFill";
import { CountUp, Stagger } from "@/components/motion";
import { Breadcrumbs, ClosingBand, LinkCards, RemoteTrack, Section, h2, page, pageYMasthead } from "@/components/templates/parts";
import { VideoFrame } from "@/components/VideoFrame";
import { brand } from "@/config/brand";
import { hubIdOf, hubNodes, routes } from "@/config/routes";
import { cities, guides, services } from "@/content";
import { heroArt, heroImagePath } from "@/content/hero-art";
import { hubLead } from "@/content/hubs";
import { cn } from "@/lib/utils";
import { StudioArt } from "./StudioArt";
import styles from "./Studio.module.css";

const description = "WordPress engineers for sites that are down, hacked or slow, plus care plans and development.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: routes.about },
};

export default function About() {
  return (
    <div className={cn(page, pageYMasthead)}>
      <JsonLd data={aboutLd({ name: `About ${brand.name}`, description, path: routes.about })} />
      <header className={cn("full-bleed relative isolate flex flex-col overflow-hidden border-b border-line", styles.studio)}>
        <div className={page}>
          <Breadcrumbs items={nodeCrumbs(routes.about)} tone="photo" />
        </div>
        <div className={cn(page, "my-auto", styles.copy)}>
          <h1 className={styles.headline}>
            <span>Meet the people</span>{" "}<span>who fix WordPress.</span>
          </h1>
          <p className={styles.intro}>
            We’re the engineers who get your WordPress site back online, fix what went wrong and keep it running.
          </p>
          <div className={cn("cta-row", styles.buttons)}>
            <BookLink location="about:hero" className="btn-primary" />
            <ChatButton location="about:hero" className="btn-secondary" />
          </div>
        </div>
        <StudioArt />
      </header>

      {/* This section once had to refuse `reveal` altogether: the banner puts its heading within a
          few pixels of the fold at 768, it parked inside its own entry range at load, and a scrubbed
          opacity ramp meant axe read the heading, the lead and all twelve directory strings at part
          opacity. The reveal is played rather than scrubbed now, so there is no park position for a
          contrast ratio to be caught at, and the exception is retired. Written out rather than built
          with `Section` for the remaining, smaller reason: `Section` wraps its children in one
          `mt-6` div and this one has two blocks with their own spacing. The margins and the heading
          are `Section`'s own, and so is the marker placement: the heading and the sentence carry
          their own, and the card grid carries its own inside `LinkCards`. */}
      <section aria-labelledby="what-we-do" className="mt-16 md:mt-24">
        <SectionHeading id="what-we-do" className={h2}>
          What we work on
        </SectionHeading>
        {/* All three counted from src/content at build time, which is the only kind of number this
            page is allowed to print: the hubs rendered directly under this sentence, the services
            under them and the guides written against those. The sentence is phrased so no count
            opens it, because `hubNodes.length` sets a numeral where the word "Six" used to be: the
            six was the one figure here that was typed rather than counted, and a sentence that
            argues these numbers cannot drift may not hardcode one of them. */}
        <p className="reveal-self mt-6 max-w-[60ch] text-muted">
          The {hubNodes.length} areas below hold {services.length} services and {guides.length} written guides to specific WordPress errors.
        </p>
        {/* Six hubs, six doors, so they are cards rather than the ruled two-column rows this used
            to render: the sentence above counts them and the grid is where the reader picks one. Two
            across, which divides six evenly and leaves no card stranded beside a hole, and the page
            carries no other card grid for it to repeat. */}
        <div className="mt-6">
          <LinkCards
            items={hubNodes.map((h) => ({
              href: h.path,
              title: h.title,
              summary: hubLead[hubIdOf(h.path)],
              illustration: heroImagePath(heroArt[hubIdOf(h.path)]),
            }))}
          />
        </div>
      </section>

      {/* The three stations live in `parts.tsx` now, because the city template was rendering these
          same three entries as `sm:grid-cols-3`, which is rule 6's three equal cards in a row. Two
          call sites, one component; every measurement and every ban this shape spends is recorded
          on `RemoteTrack` itself. */}
      {/* The trust strip. Deliberately no heading: the city hub does the same with its two-cell
          measure, and a third h2 on this page would be ordering nothing. Every cell names itself.

          **It sits here, below "What we work on", and not under the masthead where a trust strip
          usually goes.** Measured at 1440, directly under the masthead put its top edge at 592px
          against a 900px viewport, which is inside the first screen, and brief rule 4 keeps the
          first viewport free of anything that animates on scroll. `CountUp` runs for 1.2s, the
          longest value in the motion table. Moved down it is comfortably past the fold at every
          width the site is checked at, the count plays as a reader arrives at it rather than
          before they have looked, and the page reads in a better order anyway: what we work on,
          then how much of it there has been, then how working with us runs.

          **Three of these four are gated claims and the fourth is counted.** `brand.stats` holds
          figures the owner has not confirmed yet, which render here in dev and preview and fail a
          production deploy until they are real (src/config/brand.ts says why that is allowed at
          all, given contract rules 6 and 8). `cities.length` is counted from src/content at build
          time, so the strip is never entirely unverified however long the other three sit.

          Cities rather than services or guides on purpose: those two are already stated as numerals
          in the sentence under "What we work on" a screen below, and a figure that appears twice on
          one page in two different type sizes reads as two different facts.

          Four cells, never three: contract rule 6 bans three equal cards in a row, and the one
          exception the site spends is the delivery track's numerals. Two across at every width below
          `lg`, four at `lg`, and never one: a single stacked column put four numerals down the page
          with nothing to compare each against, which is a list and not an instrument. The divider is
          a hairline between cells rather than a border around each, so the strip reads as one thing
          and not as four cards. `max-lg:even:border-l` draws the two-column rule rather than
          `divide-x`, which in a two-column grid would also border the third cell, down the strip's
          own left edge. It is capped at `max-lg` and not left open: `divide-x` borders the *end* of
          every cell but the last, so an unscoped `even:border-l` meets that edge at `lg` and renders
          two of the three dividers at 2px while the middle one stays at 1px.

          `Stagger` and `CountUp` are the Task 41 primitives doing exactly the job the motion table
          mapped them to. The numerals carry `tabular-nums` from `CountUp` itself, so a digit
          changing mid-count cannot change the cell's width.

          Each cell is a `HoverFill`, whose fill grows out of the cursor rather than sweeping from
          one edge; its own doc comment carries the reasoning, including the part that matters here,
          which is that **these cells are not links** and the Hover Earns It rule normally reserves
          a pointer response for things that go somewhere. Spent on the owner's instruction. */}
      <Stagger
        as="dl"
        className="mt-10 grid grid-cols-2 border-t border-line lg:grid-cols-4 lg:divide-x lg:divide-line"
      >
        {[
          { value: brand.stats.sitesRecovered, suffix: "+", label: "Sites brought back online" },
          { value: brand.stats.yearsRunning, suffix: "", label: "Years fixing WordPress" },
          // "h", not " hrs": the numeral counts up from zero, and on the way it renders every
          // integer below the target. " hrs" puts "1 hrs" on screen for a frame, which is a
          // grammar error however briefly it is up. "1h" is correct at every value it passes.
          { value: brand.stats.firstReplyHours, suffix: "h", label: "Typical first reply" },
          { value: cities.length, suffix: "", label: "Cities we work with" },
        ].map((s) => (
          <HoverFill
            key={s.label}
            className="flex flex-col border-b border-line px-4 py-5 max-lg:even:border-l lg:border-b-0 lg:px-6"
          >
            <dt className="order-2 mt-1.5 text-sm text-muted">{s.label}</dt>
            <dd className="order-1 font-display text-[2.25rem] leading-none font-extrabold tracking-[-0.04em] [font-variation-settings:'opsz'_36] md:text-[2.75rem] md:[font-variation-settings:'opsz'_44]">
              <CountUp value={s.value} suffix={s.suffix} />
            </dd>
          </HoverFill>
        ))}
      </Stagger>


      <Section id="how" title="How working with us runs">
        <RemoteTrack />
      </Section>

      <Section id="watch" title="Watch a rescue">
        <VideoFrame id="how-a-rescue-runs" className="reveal-self" />
      </Section>

      {/* The hub template's closing band. That is a repeat across the site and a deliberate one:
          contract rule 3 forbids a family repeating within one page, and the last thing every
          reading page says is the same offer in the same shape. The heading gives the two buttons a
          question to answer instead of restating the page title. */}
      <ClosingBand
        title="Want us to look at your site?"
        actions={
          <>
            <BookLink location="about:closing" className="btn-primary" />
            <ChatButton location="about:closing" className="btn-secondary" />
          </>
        }
      />
    </div>
  );
}
