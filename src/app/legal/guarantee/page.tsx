import { PageHeading, SectionHeading } from "@/components/Headings";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookLink, ChatButton } from "@/components/Cta";
import { nodeCrumbs } from "@/components/JsonLd";
import { Breadcrumbs, card, ClosingBand, h1, page, pageY, Promises, Section } from "@/components/templates/parts";
import { brand } from "@/config/brand";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";

// LetsFixWP's own guarantee (brand.guarantee) when the owner has set one, else 404. There is no
// legacy path here: fixmywp.com's guarantee belongs to a different, trading company (see the guard
// in the component).
// ponytail: states only the confirmed fact; the owner supplies the full terms.
export const metadata: Metadata = {
  title: "Guarantee",
  alternates: { canonical: routes.legal.guarantee },
  robots: { index: false, follow: true },
};

// Unconfirmed values must never reach the page (the same guard /contact/ and the footer carry).
// While it is unset the way to a human is CHAT and BOOK, which work with no email configured at all.
const hasEmail = !brand.email.includes("{{");

/**
 * /legal/guarantee/. Layout family: reading column with a standing answer card (7/5 at lg).
 *
 * Deliberately not the service page's ReadingRail (8/4, several stacked blocks) and not the contact
 * page's 5/7 two-row form grid: there is one question here and one answer to it. The left column is
 * the guarantee's own column and is where the real terms land when the owner writes them, so the
 * page does not need relaying then; the card beside it is the way out, and it sticks once that
 * column is long enough to scroll.
 *
 * The page is thin because its content is genuinely unconfirmed. No terms are written here.
 */
export default function Guarantee() {
  const g = brand.guarantee;
  // brand.guarantee or 404, and deliberately no fall-through to brand.legacy.facts. That guarantee
  // is fixmywp.com's, a different and still-trading company: brand.ts says in writing "Never the old
  // business's guarantee in legacyFacts below", and CLAUDE.md forbids reusing its content on any
  // variation. This is a strict superset of the 404 that was here (it still 404s when neither source
  // is set); the only behaviour removed is the one the spec forbids.
  if (!g) notFound();

  return (
    <div className={cn(page, pageY)}>
      {/* /legal/ sits outside SITEMAP on purpose (routes.utilityPaths), so the trail is built rather
          than walked: nodeCrumbs on a path the tree does not hold returns an empty list. */}
      <Breadcrumbs items={[...nodeCrumbs(routes.home), { name: "Guarantee", path: routes.legal.guarantee }]} />

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <PageHeading className={h1}>Our {g.days}-day guarantee</PageHeading>

          {g.placeholder && (
            // The same notice the home page's guarantee section carries, in the same words, so the
            // section and the page it links to read as one thing. Quiet on purpose: it is a note to
            // the owner, not a warning to the visitor, and a production deploy fails while it shows.
            <p className="mt-6 w-fit rounded-[14px] border border-dashed border-line-strong px-3 py-2 text-sm text-muted">
              Placeholder guarantee, not a real offer. Replace before launch.
            </p>
          )}

          {/* Everything the guarantee says today is this one line. The headline paints first and is
              never faded (it is the LCP element); the sentence it introduces arrives under it. */}
          <p className="rise-in mt-6 max-w-[60ch] text-lg" style={{ animationDelay: "70ms" }}>
            {g.summary}
          </p>

          <Section id="promises" title="What we promise">
            <p className="max-w-[60ch] text-muted">These are not the guarantee terms. They apply to every job we take.</p>
            {/* The same four sentences and the same tick treatment /contact/ gives them, from one
                source now, so the same commitments cannot read differently on the two routes that
                state them. These are not the guarantee terms and the line above says so. */}
            <Promises className="mt-5" />
          </Section>
        </div>

        {/* The way out. A visitor on this page is mid-decision, so the page may not end in a link to
            another legal document: BOOK and CHAT both work with no email and no chat provider set. */}
        <section
          aria-labelledby="ask"
          className={cn(card, "@container/cta rise-in lg:col-span-5 lg:sticky lg:top-24 lg:self-start")}
          style={{ animationDelay: "140ms" }}
        >
          <SectionHeading id="ask" className="font-display text-lg font-bold [font-variation-settings:'opsz'_18]">
            Ask about the guarantee
          </SectionHeading>
          <p className="mt-2 text-sm text-muted">
            The full terms are not published yet. If you need to know where you stand before you book, ask an engineer.
          </p>
          <div className="cta-row mt-5 gap-3">
            <BookLink location="guarantee" className="btn-primary" />
            <ChatButton location="guarantee" className="btn-secondary" />
          </div>
          {hasEmail && (
            <p className="mt-5 text-sm text-muted">
              Or email{" "}
              <a href={`mailto:${brand.email}`} className="font-semibold text-accent-text underline underline-offset-4 hover:no-underline">
                {brand.email}
              </a>
            </p>
          )}
          <p className="mt-5 border-t border-line pt-5 text-sm text-muted">
            See also our{" "}
            <Link
              href={routes.legal.terms}
              className="inline-flex min-h-6 items-center font-semibold text-accent-text underline underline-offset-4 hover:no-underline"
            >
              Terms of Service
            </Link>
          </p>
        </section>
      </div>
      {/* The answer card above carries the same pair, but it is `lg:sticky` and scrolls out of the
          column well before the reader reaches the end of the terms. The band is what the page ends
          on, the way every other reading page here does. */}
      <ClosingBand
        title="Want us to look at your site?"
        actions={
          <>
            <BookLink location="guarantee:closing" className="btn-primary" />
            <ChatButton location="guarantee:closing" className="btn-secondary" />
          </>
        }
      />
    </div>
  );
}
