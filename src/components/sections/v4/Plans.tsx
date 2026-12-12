import { SectionHeading } from "@/components/Headings";
import type { ReactNode } from "react";
import { BookLink, ChatButton } from "@/components/Cta";
import { GuaranteeBadge } from "@/components/LeadForms";
import { Ph } from "@/components/Placeholder";
import { brand } from "@/config/brand";
import { WAYS, type Way } from "@/config/ways";
import { formatPrice, prices, type Price } from "@/content/pricing";

const bigPrice = "block font-display text-[26px] leading-[1.1] font-extrabold tracking-[-0.03em] whitespace-nowrap";

/**
 * The price itself. A published price prints as itself. Until then, while `brand.plansPending` is still a
 * `confirm()` (so a production deploy fails), the mockup's rupee and dollar placeholders; and once the
 * owner says prices are not coming, the gated fixed-price claim rather than an empty cell.
 */
function PriceValue({ price }: { price: Price | null }) {
  if (price) return <span className={bigPrice}>{formatPrice(price)}</span>;
  if (brand.plansPending)
    return (
      <span className={bigPrice}>
        ₹<Ph text="[price]" />
        <small className="mt-1 block font-sans text-sm font-medium tracking-normal text-muted">
          or $<Ph text="[price]" />
        </small>
      </span>
    );
  if (brand.claims.fixedPrice) return <span className="block">Fixed price, agreed before we start</span>;
  return null;
}

const priceCell = (price: Price | null, unit: string) => (
  <>
    <PriceValue price={price} />
    <span className="mt-1 block text-[13px] text-muted">{unit}</span>
  </>
);

const start = `Within ${brand.contact.fixStart} of agreeing the price`;

// The owner's approved mockup copy. Names come from WAYS so the pricing page says the same three.
const COLUMNS: { way: Way; best: string; price: ReactNode; start: string; backup: string; report: string; guarantee: string; cta: ReactNode }[] = [
  {
    way: WAYS[0],
    best: "One broken site that needs to work again",
    price: priceCell(prices.fix, "per fix"),
    start,
    // The backup-first promise only where the owner stands behind it, as in the hero and the steps.
    backup: brand.claims.backupFirst ? "Full backup before any change" : "Agreed with you before any change",
    report: "Written report: cause, fix, what to watch",
    guarantee: "",
    cta: <BookLink location="home:plans" className="btn-primary w-full" />,
  },
  {
    way: WAYS[1],
    best: "Malware, spam redirects or a blacklist warning",
    price: priceCell(prices.cleanup, "per site"),
    start,
    backup: "Infected copy kept, clean backup after",
    report: "What got in, how, and what we closed",
    guarantee: "",
    cta: <BookLink location="home:plans" service="malware-removal" className="btn-primary w-full" />,
  },
  {
    way: WAYS[2],
    best: "Sites that earn money and cannot go down",
    price: priceCell(prices.planMonthly, "per month"),
    start: "From the day you join",
    backup: `Off-site backups every ${brand.careBackupPeriod}`,
    report: "Monthly health report",
    guarantee: " on every fix",
    cta: <ChatButton location="home:plans" service="care-plans" className="btn-secondary w-full" />,
  },
];

type Column = (typeof COLUMNS)[number];

const ROWS: { label: string; cell: (c: Column) => ReactNode }[] = [
  { label: "Best for", cell: (c) => c.best },
  { label: "Price from", cell: (c) => c.price },
  { label: "Start time", cell: (c) => <Ph text={c.start} /> },
  { label: "Backup", cell: (c) => <Ph text={c.backup} /> },
  { label: "Report", cell: (c) => c.report },
  ...(brand.guarantee ? [{ label: "Guarantee", cell: (c: Column) => <GuaranteeBadge suffix={c.guarantee} /> }] : []),
];

const chosen = (c: Column) => brand.mostChosen === c.way.id;

const cell = "border-b border-line px-4 py-3.5 text-left align-top";
// The chosen column is outlined and tinted down its whole height, rounded at its two ends.
const lit = "border-x border-x-line-strong bg-accent-tint";

/**
 * Home redesign row 9, built to the approved mockup: one comparison table from 900px, the same rows as
 * three stacked cards below it (at 760 the table ran 45px past the screen). "Most chosen" is a band
 * across the top of its column, never a pill.
 */
export function Plans() {
  return (
    <section aria-labelledby="plans" className="reveal mx-auto max-w-page px-4 py-12 md:px-6 md:py-16">
      <SectionHeading
        id="plans"
        className="font-display text-[1.875rem] leading-[1.1] font-extrabold tracking-[-0.04em] [font-variation-settings:'opsz'_30] sm:text-5xl sm:[font-variation-settings:'opsz'_48]"
      >
        Choose how you want help
      </SectionHeading>
      {brand.claims.fixedPrice && <p className="mt-3 max-w-[60ch] text-muted">Every option starts with a fixed price you agree before we begin.</p>}

      <table className="mt-8 hidden w-full border-separate border-spacing-0 text-[15px] min-[900px]:table">
        <caption className="sr-only">The three ways to work with us, compared</caption>
        <thead>
          <tr>
            <th scope="col" className={`${cell} w-[18%] pt-0 align-bottom`}>
              <span className="sr-only">Compare</span>
            </th>
            {COLUMNS.map((c) => (
              <th
                key={c.way.id}
                scope="col"
                className={`${cell} pt-0 align-bottom ${chosen(c) ? `${lit} rounded-t-[14px] border-t border-t-line-strong` : ""}`}
              >
                {chosen(c) ? (
                  <span className="-mx-4 mb-3.5 block rounded-t-[13px] bg-accent px-4 py-1.5 text-[13px] font-semibold text-on-accent">Most chosen</span>
                ) : (
                  <span aria-hidden className="block h-11" />
                )}
                <span className="block font-display text-[22px] leading-[1.15] font-extrabold tracking-[-0.03em]">{c.way.name}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.label}>
              <th scope="row" className={`${cell} text-sm font-medium text-muted`}>
                {r.label}
              </th>
              {COLUMNS.map((c) => (
                <td key={c.way.id} className={`${cell} ${chosen(c) ? lit : ""}`}>
                  {r.cell(c)}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <th scope="row" className="px-4 py-3.5">
              <span className="sr-only">Choose</span>
            </th>
            {COLUMNS.map((c) => (
              <td key={c.way.id} className={`px-4 py-3.5 ${chosen(c) ? `${lit} rounded-b-[14px] border-b border-b-line-strong` : ""}`}>
                {c.cta}
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      <div className="mt-8 grid gap-4 min-[900px]:hidden">
        {COLUMNS.map((c) => (
          <div
            key={c.way.id}
            className={`overflow-hidden rounded-[14px] border p-5 shadow-card ${chosen(c) ? "border-line-strong bg-accent-tint pt-0" : "border-line bg-surface"}`}
          >
            {chosen(c) && <span className="-mx-5 mb-4 block bg-accent px-5 py-1.5 text-[13px] font-semibold text-on-accent">Most chosen</span>}
            <h3 className="font-display text-[22px] leading-[1.15] font-extrabold tracking-[-0.03em]">{c.way.name}</h3>
            <dl className="my-4 grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-x-4 gap-y-2.5 text-[15px]">
              {ROWS.map((r) => (
                <div key={r.label} className="contents">
                  <dt className="text-sm text-muted">{r.label}</dt>
                  <dd>{r.cell(c)}</dd>
                </div>
              ))}
            </dl>
            {c.cta}
          </div>
        ))}
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
        Not sure which fits?
        <ChatButton location="home:plans-foot" className="btn-secondary" />
      </p>
    </section>
  );
}
