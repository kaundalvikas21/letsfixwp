import { CaretRightIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { ChatButton, QuoteLink } from "@/components/Cta";
import { faqLd, JsonLd, nodeCrumbs, serviceLd } from "@/components/JsonLd";
import { routes, type FlatNode } from "@/config/routes";
import { cities, getService } from "@/content";
import { citiesLead } from "@/content/notices";
import type { City } from "@/content/schema";
import { cn } from "@/lib/utils";
import { ClosingBand, Faqs, LinkCards, PageMasthead, RemoteTrack, Section, cardLink, page, pageYMasthead } from "./parts";
import styles from "./CityHero.module.css";
import { CityMapEntrance } from "./CityMapEntrance";

// Route and pin coordinates in the 1774 × 887 editorial artwork.
const journeys: Record<string, { road: string; pin: [number, number] }> = {
  "eight-cities": {
    road: "M590 622 C576 544 615 557 734 521 S745 470 718 458 Q690 444 768 436",
    pin: [768, 436],
  },
  ahmedabad: {
    road: "M617 602 C617 537 605 529 706 511 C797 496 797 468 735 460 S662 436 744 433",
    pin: [744, 433],
  },
  bengaluru: {
    road: "M633 584 C633 526 625 532 747 517 S864 465 796 456 S686 432 803 432",
    pin: [803, 432],
  },
  chennai: {
    road: "M596 577 C596 522 594 532 753 508 C827 498 841 464 762 456 S714 433 775 432",
    pin: [775, 432],
  },
  "delhi-ncr": {
    road: "M578 585 C633 533 577 538 748 511 C821 501 821 478 775 466 S756 439 803 436",
    pin: [803, 436],
  },
  hyderabad: {
    road: "M578 589 C578 534 555 551 757 513 C841 497 838 470 758 459 S718 438 787 436",
    pin: [787, 436],
  },
  kolkata: {
    road: "M566 591 C575 509 609 519 711 498 C773 485 762 463 706 453 S675 427 738 423",
    pin: [738, 423],
  },
  mumbai: {
    road: "M636 601 C692 563 613 548 593 533 C552 497 706 485 746 465 S633 443 760 423",
    pin: [760, 423],
  },
  pune: {
    road: "M510 600 Q542 557 656 549 C771 540 917 493 837 465 S664 442 800 430",
    pin: [800, 438],
  },
};

// A new city needs a journey here and public/site_images/city-editorial/<slug>.webp.
for (const c of cities) if (!journeys[c.slug]) throw new Error(`CityTemplates: city "${c.slug}" has no journey`);

function CityBackdrop({ slug = "eight-cities" }: { slug?: string }) {
  return (
    <CityMapEntrance key={slug} {...journeys[slug]}>
      <Image
        src={`/site_images/city-editorial/${slug}.webp`}
        alt=""
        width={1774}
        height={887}
        sizes={`(max-width: 767px) ${slug === "eight-cities" ? 100 : 112}vw, (max-width: 1199px) 80vw, 67vw`}
        loading="eager"
        fetchPriority="high"
      />
    </CityMapEntrance>
  );
}

/** /wordpress-development/cities/: every city, in build priority order. */
export function CityHubTemplate({ node }: { node: FlatNode }) {
  // Counted from src/content, so neither figure can drift from the grid under it.
  const measures = [
    { label: "Cities", value: cities.length },
    { label: "Services these cities ask for", value: new Set(cities.flatMap((c) => c.servicesHighlighted)).size },
  ];

  return (
    <div className={cn(page, pageYMasthead)}>
      <PageMasthead
        crumbs={nodeCrumbs(node.path)}
        className={cn(styles.hero, styles.directory)}
        backdrop={<CityBackdrop />}
        title="WordPress development by city"
        lead={citiesLead}
        actions={
          <>
            <QuoteLink location="city-hub" className="btn-primary" />
            <ChatButton location="city-hub" className="btn-secondary" />
          </>
        }
      />

      <dl className="rise-in mt-10 grid border-t border-line sm:grid-cols-2 sm:divide-x sm:divide-line" style={{ animationDelay: "210ms" }}>
        {measures.map((m) => (
          // No `first:pl-0 last:pr-0`. The pair aligned the outer numerals with the page spine,
          // which works for a bare numeral and stopped working once the About strip painted a
          // hover box behind each cell: against a painted edge a zero gutter reads as missing,
          // not as alignment. Dropped from all three strips at once, so the exception does not
          // survive on two of them looking like a bug. Task 105.
          <div key={m.label} className="flex items-baseline justify-between gap-4 border-b border-line py-4 sm:block sm:border-b-0 sm:px-5">
            <dt className="text-sm text-muted sm:order-2 sm:mt-1">{m.label}</dt>
            <dd className="font-display text-[1.75rem] font-extrabold tabular-nums tracking-[-0.03em] [font-variation-settings:'opsz'_28] sm:order-1">{m.value}</dd>
          </div>
        ))}
      </dl>

      {/* Its own card rather than `LinkCards`, because the content here is city-shaped and the
          generic one could only render it as a repeated sentence.

          Every card's title was "WordPress development in <City>", so eight cards opened with the
          same four words and the one word that differs, the only word anyone scans this page for,
          arrived last. The city is the heading now, at 24px display, and the repeated phrase is the
          14px kicker above it. The anchor's text is unchanged in content and order, so the
          accessible name and the internal anchor text are still "WordPress development in Chennai".

          `servicesHighlighted` was tried here as a row of chips and taken out again after looking
          at it. The three or four service titles run 20 to 35 characters, so in a 420px card they
          stacked one per line: four near-full-width pills under every summary, 1,200px added to an
          eight-card page, and "WordPress website design" repeated on most of them. The summary is
          already the thing that separates these cities, and it does it in the words that matter
          (Tamil and English pages, Gujarati pages, Bengali). The services are one click away on the
          page this card opens. */}
      <ul className="reveal mt-10 grid items-stretch gap-4 sm:grid-cols-2">
        {cities.map((c) => (
          // The card is hand-rolled because its body is city-shaped, but the hover is not its own:
          // `card-plate` is the same plate every other card grid slides off, from one definition in
          // globals.css. This grid was the only one the Task 61 sweep missed.
          <li key={c.slug} className="card-plate">
            <Link href={routes.city(c.slug)} className={cn(cardLink, "flex h-full flex-col")}>
              {/* The eyebrow and the caret share the card's top line, which is where `LinkCards`
                  puts its own mark. It was at the foot, pinned by `mt-auto` so a row of uneven
                  cards agreed on one line for it; at the top that agreement is free, because the
                  top edge is the line every card in a row already shares. */}
              <span className="flex items-start justify-between gap-3">
                <span className="text-sm text-muted">WordPress development in</span>
                <CaretRightIcon
                  weight="duotone"
                  aria-hidden
                  className="size-5 shrink-0 text-muted transition-[translate] duration-150 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-0.5"
                />
              </span>
              <span className="mt-1 font-display text-[1.5rem] leading-[1.15] font-extrabold tracking-[-0.03em] transition-colors duration-200 [font-variation-settings:'opsz'_24] motion-reduce:transition-none [@media(hover:hover)]:group-hover:text-accent-text">
                {c.city}
              </span>
              <span className="mt-3 text-sm text-muted">{c.seo.description}</span>
            </Link>
          </li>
        ))}
      </ul>
      {/* This page ended on the last city in the directory and said nothing after it. Its CTA pair
          moved onto the band in Task 10, which was right for the opening and left the foot of a
          fourteen-row list with no way out. The band every other reading page closes on. */}
      <ClosingBand
        title="Want a quote for your project?"
        actions={
          <>
            <QuoteLink location="city-hub:closing" className="btn-primary" />
            <ChatButton location="city-hub:closing" className="btn-secondary" />
          </>
        }
      />
    </div>
  );
}

/**
 * /wordpress-development/cities/<slug>/. Layout family: masthead over a card grid of doors, then
 * ruled local-context rows and the shared delivery track. Service JSON-LD with areaServed; no
 * LocalBusiness, because there is no office in the city.
 *
 * Rebuilt in Task 38. What it was: a bare h1 and two buttons over a photograph, then four
 * unheaded paragraphs of 160 to 590 characters set as flat `--muted` body, then the services, then
 * `remoteDelivery` as `sm:grid-cols-3` over exactly three entries, which is contract rule 6's
 * three equal cards in a row. The four problems and the four answers, in order:
 *
 * 1. **The hero said nothing.** `PageMasthead` takes a `lead` and this page passed none, so the
 *    one route whose visitor arrived from a city query opened on a title and two controls. The lead
 *    is `seo.description`, which is the sentence already written for this page and the one the
 *    visitor saw in the result they clicked. Two of the eight ran 21 words against rule 4's cap of
 *    20 and were trimmed by a word each in src/content/cities.
 * 2. **The doors arrived third.** Reordered: the services this city asks for now sit directly under
 *    the header, and the prose that used to stand between them is below. A reader who came for
 *    "WooCommerce developer in Pune" reaches the Pune WooCommerce page without reading 1,800
 *    characters about Chakan first, and a reader who wants the context still has it.
 * 3. **The context was a wall.** Same paragraphs, untouched, in a real `Section` with a heading and
 *    two columns at `lg`, each one opening on the ember tick the compare page's scenario cards use.
 *    Four entry edges instead of none, and roughly 900px of stacked text folded away. No heading
 *    per paragraph, because these are four topical blocks per city and any label over them would be
 *    a sentence this site invented about a place it has no office in.
 * 4. **Three equal cards in a row.** Gone to `RemoteTrack`, which /about/ already renders.
 *
 * No hover was added to the context rows. Every card here that lifts is a link, and a panel that
 * answers the pointer without going anywhere is the affordance this system does not hand out.
 */
export function CityTemplate({ city: c, node }: { city: City; node: FlatNode }) {
  const highlighted = c.servicesHighlighted.map((id) => getService(id)!);
  const dev = getService("website-design")!;
  const path = routes.city(c.slug);
  const loc = `city:${c.slug}`;

  return (
    <div className={cn(page, pageYMasthead)}>
      <JsonLd
        data={[
          serviceLd(dev, {
            name: `WordPress development in ${c.city}`,
            url: path,
            areaServed: { "@type": "City", name: c.city, containedInPlace: { "@type": "Country", name: "India" } },
          }),
          faqLd(c.faqs),
        ]}
      />
      <PageMasthead
        crumbs={nodeCrumbs(node.path)}
        className={styles.hero}
        backdrop={<CityBackdrop slug={c.slug} />}
        title={<>WordPress development <span className="block">in {c.city}</span></>}
        lead={c.seo.description}
        actions={
          <>
            <QuoteLink location={`${loc}:hero`} service={highlighted[0]?.id} className="btn-primary" />
            <ChatButton location={`${loc}:hero`} service={highlighted[0]?.id} className="btn-secondary" />
          </>
        }
      />

      <Section id="services" title={`What ${c.city} clients ask for`}>
        <LinkCards items={highlighted.map((s) => ({ href: s.path, title: s.title, summary: s.summary }))} />
      </Section>

      {/* Two columns at `lg` and one below it. Measured on the 1200px spine: each column is 556px,
          which puts a 450-character paragraph at about seven lines. The `68ch` cap is the one this
          content already carried and it binds in exactly one place: the single-column band from 768
          to 1023, where the column is otherwise the full width of the container and the line runs
          far past what anyone reads. In the 2-up grid and at 375 the column is narrower than the
          cap, so the cap is inert there rather than fighting the grid. (`ch` in Geist is 11.27px at
          this size, so 68ch is 766px; it is a container cap, not a character count.)

          It was 404px a task ago, when this page was `max-w-4xl`. The cap did not have to move with
          the container, and that is the point of expressing it in `ch`: it is a measure, and a
          measure does not care how wide the page it sits on is.

          `gap-y-7` against `gap-x-10`: the vertical gap is the one that says "new block" and the
          ember tick is already saying it, so the horizontal gap is the larger of the two. Were they
          equal the 2x2 would read as a four-cell grid rather than as two columns of prose.

          `reveal` on the `ul`, never on `Section`: every `li` is then watched on its own and arrives
          when it crosses the viewport edge rather than when the section does. One animated element
          per ancestor chain, which is the rule that keeps a played reveal from nesting inside
          another one. */}
      <Section id="local" title={`What ${c.city} websites are built to do`}>
        <ul className="reveal grid gap-x-10 gap-y-7 lg:grid-cols-2">
          {c.localContext.map((p) => (
            <li key={p.slice(0, 32)}>
              {/* The compare page's scenario mark, reused for the same reason it exists there: it
                  gives a run of near-identical blocks a start edge to find. A rule and not a dot,
                  because rule 6 bans decorative dots outright. */}
              <span aria-hidden className="block h-px w-8 bg-accent" />
              <p className="mt-4 max-w-[68ch] leading-relaxed text-muted">{p}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="remote" title="How working with us runs">
        <RemoteTrack />
      </Section>

      <Faqs faqs={c.faqs} />

      <ClosingBand
        title={`Want a WordPress team for ${c.city}?`}
        actions={
          <>
            <QuoteLink location={`${loc}:closing`} service={highlighted[0]?.id} className="btn-primary" />
            <ChatButton location={`${loc}:closing`} service={highlighted[0]?.id} className="btn-secondary" />
          </>
        }
      />

      <p className="mt-8 text-sm text-muted">
        <Link href={routes.cities} className="underline underline-offset-4 hover:no-underline">
          Other cities we work with
        </Link>
      </p>
    </div>
  );
}
