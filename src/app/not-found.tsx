import { PageHeading } from "@/components/Headings";
import type { Metadata } from "next";
import { BookLink, ChatButton } from "@/components/Cta";
import { LogoReveal } from "@/components/motion/interactions/LogoReveal";
import { h1, page, pageY, prose } from "@/components/templates/parts";

/**
 * The 404. Next serves this for a thrown `notFound()` and for every URL that matches no route.
 *
 * There was no such page before Task 102: an unmatched URL fell through to Next's own, which is a bare
 * line of system type on a white page. On a site whose subject is broken WordPress, the one page a
 * visitor reaches by accident was the one page that looked unfinished.
 *
 * It says what is true, which is also the offer: a page here is broken, and broken pages are the work.
 * The mark forms out of glass above it. `LogoReveal` has the reasoning for why the only moving thing on
 * the site outside the home page is here.
 *
 * No metadata beyond the title: Next already sends `noindex` with a 404 status, so the page does not
 * need to ask.
 */
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className={`${page} ${pageY}`}>
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        {/* Capped, because the reveal is square and fills its box: at full column width on a phone it
            would be the whole first screen and the headline would start below the fold. */}
        <div className="w-full max-w-[240px]">
          <LogoReveal />
        </div>
        <PageHeading className={`${h1} mt-8`}>This page is broken</PageHeading>
        <p className={`${prose} mt-5 text-pretty`}>
          The address does not match anything on the site. If you followed a link here, it is on us, and fixing broken pages
          happens to be the job.
        </p>
        <div className="cta-row mt-6 w-full justify-center gap-3">
          <BookLink location="404" className="btn-primary" />
          <ChatButton location="404" className="btn-secondary" />
        </div>
      </div>
    </div>
  );
}
