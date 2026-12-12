import { SectionHeading } from "@/components/Headings";
import { BookLink, ChatButton } from "@/components/Cta";
import { Ph } from "@/components/Placeholder";
import { brand } from "@/config/brand";
import { CtaShader } from "@/components/motion/interactions/CtaShader";

const promise = [brand.claims.fixedPrice && "A fixed price before we start.", brand.claims.backupFirst && "A backup before any change."]
  .filter(Boolean)
  .join(" ");

/**
 * The closing ask, as the approved mockup's card: the line, the two promises, how to reach a person, and
 * the page's two CTAs. The background is the shader field it always had, under the same flat scrim the
 * section's contrast was measured against; the card is glass so the field still shows through it.
 */
export function FinalCta() {
  return (
    <section aria-labelledby="final-cta" className="relative isolate overflow-hidden py-16 md:py-24">
      <span aria-hidden className="absolute inset-0 -z-20 bg-bg" />
      <CtaShader />
      <span aria-hidden className="absolute inset-0 -z-10 bg-photo-scrim" />
      <div className="reveal mx-auto max-w-page px-4 md:px-6">
      <div className="nav-glass grid gap-6 rounded-[14px] px-6 py-10 min-[800px]:grid-cols-[minmax(0,1fr)_auto] min-[800px]:items-center min-[800px]:p-12">
        <div>
          <SectionHeading
            id="final-cta"
            className="font-display text-[clamp(2.5rem,6vw,4rem)] leading-none font-extrabold tracking-[-0.04em] [font-variation-settings:'opsz'_64]"
          >
            Let&rsquo;s fix it.
          </SectionHeading>
          {promise && <p className="mt-2.5 text-muted">{promise}</p>}
          <p className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-muted">
            <span>
              Call <Ph text={brand.contact.phone} />
            </span>
            <span>
              Support hours <Ph text={brand.contact.hours} />
            </span>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <BookLink location="home:final" className="btn-primary" />
          <ChatButton location="home:final" className="btn-secondary" />
        </div>
      </div>
      </div>
    </section>
  );
}
