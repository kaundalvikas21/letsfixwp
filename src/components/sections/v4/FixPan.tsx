import { SectionHeading } from "@/components/Headings";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { BookLink } from "@/components/Cta";
import { StackCards } from "@/components/motion/interactions/StackCards";
import { brand } from "@/config/brand";
import styles from "./RepairSteps.module.css";

const { fixedPrice, backupFirst } = brand.claims;

/**
 * The five steps, in the owner's approved mockup wording. `log` is the right-hand panel of each card:
 * a short illustrative log of that step, `aria-hidden` because it shows what the step looks like rather
 * than saying anything the sentence beside it does not. They are sample lines, not a real job; replace
 * them with real captures once `npm run capture` has a run to show (docs/image-todo.md).
 *
 * The price and backup wording rides on `brand.claims`, as it does in the hero: if the owner turns
 * `fixedPrice` off the steps speak of a quote, and if `backupFirst` is off the backup step is not shown
 * and the count says four.
 */
const ALL_STEPS = [
  {
    title: "Diagnose",
    text: "We find the cause from your logs and error screens before we touch anything.",
    get: fixedPrice ? "A written diagnosis and a fixed price, before any work." : "A written diagnosis and a quote, before any work.",
    log: { head: "$ tail wp-content/debug.log", lines: ["PHP Fatal error: Allowed memory size of", "134217728 bytes exhausted in", "wp-content/plugins/slider-pro/core.php:412"], end: "Cause found: slider-pro 3.2.1 after an update" },
  },
  {
    title: "Back up",
    claim: backupFirst,
    text: "A full copy of your files and database, taken before any change.",
    get: "A restore point we can roll back to at any moment.",
    log: { head: "backup started", lines: ["files.tar.gz        2.1 GB   done", "database.sql         38 MB   done", "stored off-site     verified"], end: "Restore point ready" },
  },
  {
    title: "Repair",
    text: fixedPrice ? "We fix the cause at the price you agreed. Nothing extra without asking." : "We fix the cause. Nothing extra without asking.",
    get: fixedPrice ? "The fault fixed at the agreed price, nothing added." : "The fault fixed, nothing added without asking.",
    log: { head: "plugin rollback", lines: ["slider-pro      3.2.1  to  3.1.9", "memory_limit    128M   to  256M", "page cache      cleared"], end: "Site responding: 200 OK" },
  },
  {
    title: "Verify",
    text: "We test the pages, forms and checkout your site depends on.",
    get: "Proof that what earns you money works again.",
    log: { head: "checks", lines: ["GET /            200   0.8s", "GET /shop/       200   1.1s", "GET /checkout/   200   test order passed"], end: "Contact form: message delivered" },
  },
  {
    title: "Harden",
    text: "We close what let it break and send you a written report.",
    get: "A report of what broke, why, and what we closed.",
    log: { head: "hardening", lines: ["14 plugins updated", "2 unused admin accounts removed", "minor auto-updates switched on"], end: "Report sent to you" },
  },
];

const STEPS = ALL_STEPS.filter((s) => s.claim !== false);
const COUNT = ["zero", "one", "two", "three", "four", "five"][STEPS.length] ?? String(STEPS.length);

function RepairBooking() {
  return (
    <div className="mt-5 flex flex-col items-start gap-x-4 gap-y-2 text-[15px] text-muted sm:flex-row sm:items-center min-[900px]:mt-6">
      <BookLink location="home:fix-pan" className="btn-primary shrink-0" />
      {fixedPrice && <span>You see the price before step 1 starts.</span>}
    </div>
  );
}

/**
 * Funnel stage two, the fix (home redesign row 6), built to the approved mockup. Under 900px a numbered
 * list going down with a rule joining the numbers; from 900px the stacking cards. Numbering is a logged
 * deviation from contract rule 6, asked for by the owner.
 */
export function FixPan() {
  return (
    <section aria-labelledby="the-fix" className="reveal mx-auto max-w-page px-4 py-12 md:px-6 md:py-16">
      <SectionHeading
        id="the-fix"
        className="font-display text-[1.875rem] leading-[1.1] font-extrabold tracking-[-0.04em] [font-variation-settings:'opsz'_30] sm:text-5xl sm:[font-variation-settings:'opsz'_48]"
      >
        Here is what we do next.
      </SectionHeading>
      <p className="mt-3 max-w-[60ch] text-muted">The same {COUNT} steps on every job, in this order.</p>

      {/* Phones and tablets: the list. */}
      <ol aria-label={`The ${COUNT} steps of a fix`} className="mt-8 grid gap-5 min-[900px]:hidden">
        {STEPS.map((s, i) => {
          const last = i === STEPS.length - 1;
          return (
            <li key={s.title} className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-4">
              {!last && <span aria-hidden className={`${styles.connector} absolute top-[52px] -bottom-3.5 left-[22px] w-px bg-line-strong`} />}
              <span
                aria-hidden
                className={`grid size-11 place-items-center rounded-[14px] border font-display text-xl font-extrabold ${
                  last ? "border-accent bg-accent text-on-accent" : "border-line-strong bg-surface-2"
                }`}
              >
                {i + 1}
              </span>
              <div>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-[15px] text-muted">{s.text}</p>
                <p className="mt-2 flex items-start gap-2 text-[15px]">
                  <ArrowRightIcon weight="bold" className="mt-1 size-4 shrink-0 text-accent-text" aria-hidden />
                  {s.get}
                </p>
                {last && <RepairBooking />}
              </div>
            </li>
          );
        })}
      </ol>

      {/* 900px and up: the stack. */}
      <StackCards label={`The ${COUNT} steps of a fix`}>
        {STEPS.map((s, i) => (
          <div key={s.title} className="contents">
            <div className="flex items-center gap-3.5 border-b border-line">
              <span aria-hidden className="min-w-4 font-display text-[22px] leading-none font-extrabold text-accent-text">
                {i + 1}
              </span>
              <h3 className="font-display text-[22px] leading-none font-extrabold tracking-[-0.03em]">{s.title}</h3>
            </div>
            <div className="grid min-h-0 grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-8 pt-6">
              <div>
                <p className="max-w-[38ch] text-muted">{s.text}</p>
                <p className="mt-4 flex items-start gap-2 text-[15px]">
                  <ArrowRightIcon weight="bold" className="mt-0.5 size-[18px] shrink-0 text-accent-text" aria-hidden />
                  <span>{s.get}</span>
                </p>
                {i === STEPS.length - 1 && <RepairBooking />}
              </div>
              <div aria-hidden className="overflow-clip rounded-[14px] border border-line bg-bg px-[18px] py-4 font-mono text-[13px] leading-[1.75] text-muted">
                <div className="truncate whitespace-pre font-medium text-text">{s.log.head}</div>
                {s.log.lines.map((l) => (
                  <div key={l} className="truncate whitespace-pre">
                    {l}
                  </div>
                ))}
                <div className={`${styles.result} truncate whitespace-pre text-accent-text`}>{s.log.end}</div>
              </div>
            </div>
          </div>
        ))}
      </StackCards>
    </section>
  );
}
