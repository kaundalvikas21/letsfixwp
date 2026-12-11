import Image from "next/image";
import { BookLink, ChatButton } from "@/components/Cta";
import { hasScreen } from "@/components/Photo";
import { BeforeAfter } from "./BeforeAfter";

const BROKEN = "/screens/critical-error-on-this-website.png";
const RESTORED = "/screens/restored.png";

const shot = (src: string, alt: string) => (
  <Image src={src} alt={alt} fill sizes="(min-width: 960px) 44rem, 92vw" className="object-cover object-top" />
);

/**
 * The working site, until `npm run capture` writes the real one (docs/image-todo.md). The approved
 * mockup's stand-in: a plain shop page in the site's own light and dark tokens, `aria-hidden` and with
 * an empty alt story, because it is not a screen of anyone's site. A logged exception to contract rule 5
 * (no div-built screenshots) that ends the day `public/screens/restored.png` exists.
 */
const StandIn = () => (
  <div aria-hidden className="grid size-full grid-rows-[auto_1fr_auto] bg-text text-[13px] leading-snug text-bg">
    <div className="flex items-center justify-between px-[5%] pt-[4%] pb-[2%]">
      <b className="text-[clamp(12px,1.6vw,16px)]">yourshop.com</b>
      <span className="flex gap-4 text-[clamp(10px,1.2vw,13px)] whitespace-nowrap opacity-70">
        <span>Shop</span>
        <span>About</span>
        <span>Contact</span>
      </span>
    </div>
    <div className="grid content-center gap-2 px-[5%] py-[2%]">
      <span className="text-[clamp(16px,3vw,32px)] leading-[1.05] font-bold tracking-[-0.02em]">New season stock is in.</span>
      <span className="w-max rounded-[8px] bg-bg px-3 py-1.5 text-[clamp(10px,1.2vw,13px)] text-text">Shop now</span>
    </div>
    <div className="grid grid-cols-3 gap-[3%] px-[5%] pb-[5%]">
      <span className="aspect-[4/3] rounded-[8px] bg-bg/15" />
      <span className="aspect-[4/3] rounded-[8px] bg-bg/25" />
      <span className="aspect-[4/3] rounded-[8px] bg-bg/10" />
    </div>
  </div>
);

/**
 * The result (home redesign row 8), to the approved mockup: the words and both CTAs on the left, the
 * before and after on the right, labels under the frame and never on the image.
 */
export function Restored() {
  return (
    <section aria-labelledby="same-site" className="reveal mx-auto max-w-page px-4 py-12 md:px-6 md:py-16">
      <div className="grid items-center gap-7 min-[960px]:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] min-[960px]:gap-12">
        <div>
          <h2
            id="same-site"
            className="font-display text-[1.875rem] leading-[1.1] font-extrabold tracking-[-0.04em] text-balance [font-variation-settings:'opsz'_30] sm:text-5xl sm:[font-variation-settings:'opsz'_48]"
          >
            Same site. Working again.
          </h2>
          <p className="mt-3 max-w-[60ch] text-muted">Fixed, not rebuilt. Your theme, your content and your address stay as they were.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookLink location="home:restored" className="btn-primary" />
            <ChatButton location="home:restored" className="btn-secondary" />
          </div>
        </div>

        <div>
          <BeforeAfter
            label="Compare the broken site with the fixed site"
            before={shot(BROKEN, 'A WordPress site showing "There has been a critical error on this website."')}
            after={hasScreen(RESTORED) ? shot(RESTORED, "The same WordPress site loading normally again") : <StandIn />}
          />
          <p aria-hidden className="mt-3 flex justify-between gap-3 text-sm text-muted">
            <span>Before: critical error</span>
            <span>After: same site, working</span>
          </p>
        </div>
      </div>
    </section>
  );
}
