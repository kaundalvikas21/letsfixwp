"use client";

import { CheckIcon, ShieldCheckIcon } from "@phosphor-icons/react/ssr";
import { useState, type FormEvent, type ReactNode } from "react";
import { submitLead } from "@/app/contact/actions";
import { leadErrors, leadMax, type Lead, type LeadField } from "@/app/contact/booking-schema";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Ph } from "@/components/Placeholder";
import { brand } from "@/config/brand";
import { leadHandoff } from "@/lib/booking";
import { CTA } from "@/config/cta";
import { track } from "@/lib/track";

/**
 * The two short forms the home redesign asks for (rows 5 and 7): the chat request card and the free
 * check box. Same request, different fields, one Server Action (`submitLead`), validated by the same
 * schema on both sides so a visitor sees the server's wording before anything is sent.
 *
 * While `brand.leadsDelivered` is false, `submitLead` validates and delivers nothing, so the thank-you
 * step does not claim a call is coming: it hands the request over through the visitor's own email app
 * (or as text to copy while no support address is confirmed), the same way the booking flow does.
 */

/** Where a request came from: the page, the service or problem the button named, a site typed earlier. */
export type LeadContext = { page?: string; topic?: string; siteUrl?: string };

type Errors = Partial<Record<LeadField, string>>;

const field = "mt-1.5 min-h-11 w-full rounded-[14px] border border-line-strong bg-bg px-4 py-2.5 text-base aria-[invalid=true]:border-accent";
const label = "block text-sm font-medium";

function useLead(kind: Lead["kind"], context: LeadContext = {}) {
  const [lead, setLead] = useState<Lead>({
    kind,
    name: "",
    phone: "",
    whatsapp: true,
    email: "",
    siteUrl: context.siteUrl ?? "",
    message: "",
    page: context.page ?? "",
    topic: context.topic ?? "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  const set = (patch: Partial<Lead>) => setLead((l) => ({ ...l, ...patch }));

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    // After the render that marks the fields, not before it: aria-invalid is not on them yet here.
    const focusFirst = () => setTimeout(() => form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus(), 0);
    // The page is read at send time, so a request carries the path it was actually sent from.
    const sent = { ...lead, page: lead.page || window.location.pathname };
    const local = leadErrors(sent);
    setErrors(local);
    setFailed(false);
    if (Object.keys(local).length) return focusFirst();
    setPending(true);
    try {
      const res = await submitLead(sent);
      if (res.ok) {
        track("lead_submit", { kind });
        setLead(sent);
        setDone(true);
      } else if (Object.keys(res.fieldErrors).length) {
        setErrors(res.fieldErrors);
        focusFirst();
      } else setFailed(true); // Rejected as a whole, with nothing to point at: say it did not send.
    } catch {
      // The request never landed. Keep everything typed and say so; nothing is lost by retrying.
      setFailed(true);
    } finally {
      setPending(false);
    }
  };

  return { lead, set, errors, failed, pending, done, submit };
}

function Field({ id, text, error, children }: { id: string; text: ReactNode; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={label}>
        {text}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-[13px] text-accent-text">
          {error}
        </p>
      )}
    </div>
  );
}

const invalid = (id: string, error?: string) => ({ "aria-invalid": !!error, "aria-describedby": error ? `${id}-error` : undefined });

/** Copies text, and says so. A blocked clipboard leaves the label as it was; the text is shown to select. */
export function CopyButton({ text, label, className = "btn-primary mt-3 w-full" }: { text: string; label: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? "Copied" : label}
    </button>
  );
}

/** The one step left while leads are not delivered: the request goes over by email, or is copied. */
function LeadHandoff({ lead }: { lead: Lead }) {
  const h = leadHandoff(lead);
  return (
    <div className="rounded-[14px] border border-line-strong bg-surface-2 p-4">
      <p className="text-sm text-muted">{h.note}</p>
      {h.kind === "copy" ? (
        <>
          <CopyButton text={h.text} label={h.label} />
          <pre className="mt-3 max-h-40 overflow-auto rounded-[14px] bg-bg p-3 font-mono text-xs whitespace-pre-wrap">{h.text}</pre>
        </>
      ) : (
        <a href={h.href} className="btn-primary mt-3 w-full">
          {h.label}
        </a>
      )}
    </div>
  );
}

const SendFailed = () => (
  <p role="alert" className="text-sm font-semibold">
    That did not send. Check your connection and try again.
  </p>
);

/**
 * The guarantee as a badge, wherever the redesign asks for one (row 11). Renders nothing when there is
 * none. While the guarantee is still a placeholder the badge is dashed and its words are marked, the same
 * as every other unconfirmed value, so a preview never reads it as a real offer.
 */
export function GuaranteeBadge({ className = "", suffix = "" }: { className?: string; suffix?: string }) {
  const g = brand.guarantee;
  if (!g) return null;
  return (
    <span
      className={`inline-flex min-h-10 w-max items-center gap-2 rounded-[14px] border border-line-strong bg-surface px-3 text-sm font-medium whitespace-nowrap ${
        g.placeholder ? "border-dashed text-muted" : ""
      } ${className}`}
    >
      <ShieldCheckIcon weight="duotone" className="size-[18px] shrink-0 text-accent-text" aria-hidden />
      {g.placeholder ? <Ph text={`[${g.days}-day guarantee]`} /> : `${g.days}-day guarantee`}
      {suffix}
    </span>
  );
}

/**
 * Row 5: the card the chat button opens while no live chat vendor is switched on. It owns the dialog's
 * title and description, so the thank-you state can replace the whole card as the mockup does.
 */
export function ChatRequestForm({ onDone, context }: { onDone: () => void; context?: LeadContext }) {
  const { lead, set, errors, failed, pending, done, submit } = useLead("chat", context);
  const first = lead.name.split(/\s+/)[0];
  const reach = `${lead.whatsapp ? "on WhatsApp" : "by phone"} at ${lead.phone}`;

  if (done)
    return (
      <div role="status" className="grid gap-3.5">
        {/* The tick draws itself once; reduced motion gets it already drawn. */}
        <span className="grid size-14 place-items-center rounded-[14px] border border-accent bg-accent-tint text-accent-text">
          <CheckIcon weight="bold" className="rise-in size-7" aria-hidden />
        </span>
        {/* Focus moves to the heading, so a screen reader announces the result and the form's
            submit button, which just left the DOM, does not drop focus onto the dialog itself. */}
        <DialogTitle ref={(el: HTMLHeadingElement | null) => el?.focus()} tabIndex={-1} className="font-display text-2xl font-extrabold tracking-[-0.03em] outline-none">
          {brand.leadsDelivered ? `Thanks, ${first}.` : `One last step, ${first}.`}
        </DialogTitle>
        <DialogDescription className="text-muted">
          {brand.leadsDelivered ? "An engineer" : "Send us your request and an engineer"} will contact you within{" "}
          <Ph text={brand.contact.chatReply} /> {reach}.
        </DialogDescription>
        {!brand.leadsDelivered && <LeadHandoff lead={lead} />}
        <GuaranteeBadge suffix=" on the fix" />
        <button type="button" onClick={onDone} className="btn-secondary">
          Done
        </button>
      </div>
    );

  return (
    <form noValidate onSubmit={submit} className="grid gap-3.5">
      <div className="pr-10">
        <DialogTitle className="font-display text-2xl font-extrabold tracking-[-0.03em]">{CTA.CHAT}</DialogTitle>
        <DialogDescription className="mt-1 text-[15px] text-muted">A person reads this, not a bot.</DialogDescription>
      </div>
      <Field id="chat-name" text="Name" error={errors.name}>
        <input id="chat-name" autoComplete="name" maxLength={leadMax.name} value={lead.name} onChange={(e) => set({ name: e.target.value })} className={field} {...invalid("chat-name", errors.name)} />
      </Field>
      <div>
        <Field id="chat-phone" text="Mobile" error={errors.phone}>
          <input id="chat-phone" type="tel" autoComplete="tel" maxLength={leadMax.phone} placeholder="+91 98765 43210" value={lead.phone} onChange={(e) => set({ phone: e.target.value })} className={field} {...invalid("chat-phone", errors.phone)} />
        </Field>
        <label className="mt-2 flex min-h-8 cursor-pointer items-center gap-2.5 text-[15px]">
          <input type="checkbox" checked={lead.whatsapp} onChange={(e) => set({ whatsapp: e.target.checked })} className="size-5 accent-[var(--accent)]" />
          Reach me on WhatsApp
        </label>
      </div>
      <Field id="chat-email" text="Email" error={errors.email}>
        <input id="chat-email" type="email" autoComplete="email" maxLength={leadMax.email} value={lead.email} onChange={(e) => set({ email: e.target.value })} className={field} {...invalid("chat-email", errors.email)} />
      </Field>
      <Field id="chat-message" text={<>What&apos;s wrong? <span className="font-normal text-muted">(optional)</span></>} error={errors.message}>
        <input id="chat-message" maxLength={leadMax.message} placeholder="e.g. white screen after an update" value={lead.message} onChange={(e) => set({ message: e.target.value })} className={field} {...invalid("chat-message", errors.message)} />
      </Field>
      {failed && <SendFailed />}
      <button type="submit" disabled={pending} className="btn-primary w-full disabled:opacity-60">
        {pending ? "Sending" : "Start chat"}
      </button>
      {brand.claims.fixedPrice && <p className="text-[13px] text-muted">Free to ask. You agree a price before any work starts.</p>}
    </form>
  );
}

/** Row 7: the box under the problem grid, for a visitor who cannot name their problem. */
export function FreeCheckForm() {
  const { lead, set, errors, failed, pending, done, submit } = useLead("check");

  if (done)
    return (
      <div role="status" className="flex items-start gap-3">
        <ShieldCheckIcon weight="duotone" className="size-7 shrink-0 text-accent-text" aria-hidden />
        <div className="grid min-w-0 flex-1 gap-3">
          <div>
            <b>{brand.leadsDelivered ? "Got it." : "One last step."}</b>
            <p className="mt-1">
              {brand.leadsDelivered ? "We’ll" : "Send us the request and we’ll"} check {lead.siteUrl} and reply on {lead.phone} within{" "}
              <Ph text={brand.contact.checkReply} />.
            </p>
          </div>
          {!brand.leadsDelivered && <LeadHandoff lead={lead} />}
        </div>
      </div>
    );

  return (
    <form noValidate onSubmit={submit} className="grid gap-3 min-[600px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] min-[600px]:items-start">
      <Field id="check-site" text="Website address" error={errors.siteUrl}>
        <input id="check-site" inputMode="url" autoComplete="url" maxLength={leadMax.siteUrl} placeholder="yourshop.com" value={lead.siteUrl} onChange={(e) => set({ siteUrl: e.target.value })} className={field} {...invalid("check-site", errors.siteUrl)} />
      </Field>
      <Field id="check-phone" text="Mobile" error={errors.phone}>
        <input id="check-phone" type="tel" autoComplete="tel" maxLength={leadMax.phone} placeholder="+91 98765 43210" value={lead.phone} onChange={(e) => set({ phone: e.target.value })} className={field} {...invalid("check-phone", errors.phone)} />
      </Field>
      {/* Lined up with the inputs, not the labels: the label row is 1.25rem plus the input's own 0.375rem. */}
      <button type="submit" disabled={pending} className="btn-primary w-full disabled:opacity-60 min-[600px]:mt-[1.6875rem] min-[600px]:w-auto">
        {pending ? "Sending" : CTA.CHECK}
      </button>
      {failed && (
        <div className="min-[600px]:col-span-3">
          <SendFailed />
        </div>
      )}
    </form>
  );
}
