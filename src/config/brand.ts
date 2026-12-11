import { SITE_URL } from "./sitemap";

/**
 * Brand config (docs/foundation.md, BRAND CONFIG).
 * `confirm(...)` marks a value the owner has not confirmed yet. Unconfirmed values work in dev and
 * local builds (with a loud warning from next.config.ts) and fail the build on a production deploy.
 * To confirm a value, replace `confirm("...", value)` with the plain value.
 */
type Unconfirmed<T> = { readonly unconfirmed: string; readonly value: T };
const confirm = <T>(what: string, value: T): Unconfirmed<T> => ({ unconfirmed: what, value });

/** LetsFixWP's own guarantee. Shown by the v3 manifesto card and /legal/guarantee/ once set. */
type Guarantee = { days: number; summary: string; placeholder?: true }; // placeholder: marked on the page

const input = {
  name: "LetsFixWP",
  domain: SITE_URL,
  email: confirm("support email address", "{{CONFIRM support email}}"),
  accent: "#CC3333",
  currency: confirm("currency: INR, USD or both", "INR" as "INR" | "USD" | "both"),
  gst: {
    registered: confirm("GST registration (true or false)", false),
    gstin: null as string | null,
  },
  // Promises the v3 home page makes (src/components/sections/v3/Hero.tsx and Security.tsx). Confirm each one the business stands
  // behind; for any that is not true, delete its words from the hero copy and from this list.
  claims: {
    sameDay: confirm("claim: a broken site is back online the same day (hero headline)", true),
    vetted: confirm("claim: every engineer is vetted", true),
    bookingMinutes: confirm("claim: booking a fix takes about two minutes", 2),
    fixedPrice: confirm("claim: fixes are fixed price, agreed before work starts", true),
    backupFirst: confirm("claim: a full backup is taken before any change", true),
    ownLogin: confirm("claim: we work through a login you create for us and never ask for your password", true),
    accessRemoved: confirm("claim: our access is removed when the work is done", true),
    checkTurnaround: confirm("claim: how long a free site check takes to come back", "two working days"),
  },
  // The figures /about/ prints as big numerals.
  //
  // Every one of these is a factual claim about the business made to a customer, which contract
  // rule 6 ("invented statistics") and rule 8 ("numbers on screen come only from src/content or
  // getSiteStatus()") both exist to stop appearing by accident. They are allowed here, and only
  // here, because `confirm()` is the mechanism for exactly this: the numbers render in dev and in
  // preview so the section can be designed and reviewed, and a production deploy fails until the
  // owner replaces each one with the real figure. The defaults below are placeholders, not
  // estimates, and nobody should read them as the business's actual record.
  //
  // The fourth cell on that strip is `cities.length`, counted from src/content at build time, so
  // the strip is never entirely unverified however long these sit unconfirmed.
  stats: {
    sitesRecovered: confirm("stat: how many WordPress sites have been brought back online to date", 500),
    yearsRunning: confirm("stat: how many years the business has been fixing WordPress", 6),
    firstReplyHours: confirm("stat: typical hours to a first reply on a new ticket", 2),
  },
  // Live chat. The runtime switch is NEXT_PUBLIC_CHAT_PROVIDER (+ NEXT_PUBLIC_CHAT_ID); this entry exists so a
  // production deploy fails until the owner has actually chosen one, or confirmed there is none.
  chatProvider: confirm("chat provider: set NEXT_PUBLIC_CHAT_PROVIDER to crisp, intercom, tawk or chatwoot, or confirm none", process.env.NEXT_PUBLIC_CHAT_PROVIDER ?? null),
  // How a booked job is paid for or scheduled (src/lib/booking.ts). null = no provider yet, and the flow hands
  // the ticket over by email instead. "razorpay" | "stripe" | "cal" once the owner picks one.
  bookingProvider: confirm("booking handoff: Razorpay, Stripe, Cal.com or none", null as "razorpay" | "stripe" | "cal" | null),
  // PLACEHOLDER so the design can be reviewed: the card and /legal/guarantee/ show it with a visible "placeholder"
  // note, and a production deploy fails while it is wrapped in confirm(). Replace with the plain value once decided:
  // { days, summary } to publish LetsFixWP's real guarantee, or null for none.
  // Never the old business's guarantee in legacyFacts below: it is not this company's promise.
  guarantee: confirm("guarantee: LetsFixWP's own guarantee (days and a one-sentence summary), or null for none", { days: 14, summary: "Placeholder: one sentence on what the guarantee covers and how to claim it.", placeholder: true } as Guarantee | null),
  // How a visitor reaches a person (home redesign, rows 3, 5 and 10). Placeholders in brackets render in dev
  // and preview so the header, the bottom bar and the chat form can be reviewed; a production deploy fails
  // until each is replaced. Numbers in international format, e.g. "+91 98765 43210".
  // The chat form and the free check box do not deliver anywhere yet (src/app/contact/actions.ts): confirm
  // the reply times only once a request actually reaches an inbox.
  contact: {
    phone: confirm("phone number for calls, international format", "+91 [phone]"),
    whatsapp: confirm("WhatsApp number, international format", "+91 [WhatsApp]"),
    hours: confirm("support hours, e.g. Mon to Sat, 9am to 9pm IST", "[support hours]"),
    chatReply: confirm("how soon an engineer replies to a chat request, e.g. 15 minutes", "[time]"),
    fixStart: confirm("how soon a one-time fix or cleanup starts once the price is agreed, e.g. 2 hours", "[time]"),
    checkReply: confirm("how soon a free site check gets its reply, e.g. 24 hours", "[X hours]"),
  },
  // Placeholders the home comparison table shows until src/content/pricing.ts has real prices (INR and USD)
  // and the care plan's backup schedule is decided.
  // Whether submitLead (src/app/contact/actions.ts) delivers the chat card and the free check to a real
  // inbox. false = it does not yet, so the thank-you step hands the request over through the visitor's own
  // email app, the way booking does, and never promises a call nobody was told about. Wire delivery in
  // submitLead first, then set this to plain true.
  leadsDelivered: confirm("chat requests and free checks reach an inbox (wire delivery in submitLead, then set true)", false),
  plansPending: confirm("prices per option in INR and USD in src/content/pricing.ts; set to false once they are in", true),
  careBackupPeriod: confirm("how often a care plan backs a site up off-site, e.g. day", "[period]"),
  // The column the home comparison table marks "Most chosen". A claim about what customers pick, so it waits
  // on the owner like every other claim. null for no mark.
  mostChosen: confirm("plan marked Most chosen on the home page", "emergency" as "emergency" | "malware-removal" | "care-plans" | null),
  legacy: {
    // Confirmed false by the owner on 2026-10-07: letsfixwp.com is a different business from fixmywp.com, which
    // is still live and trading. Nothing belonging to that company may appear here. The branch below is dead as
    // a result and is kept only until the removal pass; do not flip this back without a written instruction.
    enabled: false,
  },
};

const isUnconfirmed = (v: unknown): v is Unconfirmed<unknown> =>
  typeof v === "object" && v !== null && "unconfirmed" in v && "value" in v;

const collect = (o: Record<string, unknown>, out: string[] = []) => {
  for (const v of Object.values(o)) {
    if (isUnconfirmed(v)) out.push(v.unconfirmed);
    else if (v && typeof v === "object") collect(v as Record<string, unknown>, out);
  }
  return out;
};

/** Every value still waiting on the owner. next.config.ts reports these at build time. */
export const unconfirmedBrandFields = collect(input);

const v = <T>(x: T | Unconfirmed<T>): T => (isUnconfirmed(x) ? x.value : x);

/**
 * Facts that belong to the old fixmywp.com business. They render only when legacy.enabled is true
 * (docs/foundation.md): the guarantee, the hacked-site promise, the care plan free fix, the two
 * testimonials (src/content/testimonials.ts) and the old address.
 */
const legacyFacts = {
  guaranteeDays: 30,
  hackedPromise: "restored in a day or less",
  freeFixValue: "$150.00",
  address: {
    street: "2852 S. Willamette St. #272",
    locality: "Eugene",
    region: "OR",
    postalCode: "97405",
    country: "US",
  },
  hours: "Mon. to Fri. 8am to 6pm PST",
  oldDomain: "fixmywp.com",
} as const;

const legacyEnabled = v(input.legacy.enabled);

export const brand = {
  name: v(input.name),
  domain: input.domain,
  email: v(input.email),
  accent: input.accent,
  currency: v(input.currency),
  gst: { registered: v(input.gst.registered), gstin: input.gst.gstin },
  stats: {
    sitesRecovered: v(input.stats.sitesRecovered),
    yearsRunning: v(input.stats.yearsRunning),
    firstReplyHours: v(input.stats.firstReplyHours),
  },
  chatProvider: v(input.chatProvider),
  bookingProvider: v(input.bookingProvider),
  guarantee: v(input.guarantee),
  claims: {
    sameDay: v(input.claims.sameDay),
    vetted: v(input.claims.vetted),
    bookingMinutes: v(input.claims.bookingMinutes),
    fixedPrice: v(input.claims.fixedPrice),
    backupFirst: v(input.claims.backupFirst),
    ownLogin: v(input.claims.ownLogin),
    accessRemoved: v(input.claims.accessRemoved),
    checkTurnaround: v(input.claims.checkTurnaround),
  },
  contact: {
    phone: v(input.contact.phone),
    whatsapp: v(input.contact.whatsapp),
    hours: v(input.contact.hours),
    chatReply: v(input.contact.chatReply),
    fixStart: v(input.contact.fixStart),
    checkReply: v(input.contact.checkReply),
  },
  leadsDelivered: v(input.leadsDelivered),
  plansPending: v(input.plansPending),
  careBackupPeriod: v(input.careBackupPeriod),
  mostChosen: v(input.mostChosen),
  legacy: { enabled: legacyEnabled, facts: legacyEnabled ? legacyFacts : null },
} as const;

/**
 * The Open Graph fields every route shares.
 *
 * **Spread this into any page-level `openGraph`.** Next merges metadata shallowly from the root
 * layout down, so a page that exports its own `openGraph` object **replaces** the root's rather than
 * merging into it, and every key the page does not restate is simply lost. That is documented
 * behaviour, not a bug, and it had quietly dropped `og:site_name` and `og:locale` from 80 of the 98
 * prerendered pages: everything that goes through `pageMetadata`, which is every service, guide,
 * city and comparison page.
 */
/** `tel:` and WhatsApp links from the numbers above, digits only. */
export const telHref = (n: string) => `tel:+${n.replace(/\D/g, "")}`;
export const whatsappHref = (n: string) => `https://wa.me/${n.replace(/\D/g, "")}`;

export const sharedOpenGraph = { siteName: brand.name, type: "website", locale: "en_IN" } as const;
