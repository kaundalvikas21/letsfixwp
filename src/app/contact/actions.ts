"use server";

import { bookingSchema, leadErrors, leadSchema, type BookingField, type LeadField } from "./booking-schema";

export type BookingResult = { ok: true; ref: string } | { ok: false; error: string; fieldErrors: Partial<Record<BookingField, string>> };

/** A short human reference the visitor can quote. Not a database id: nothing is stored yet. */
const makeRef = () => `LFW-${Date.now().toString(36).toUpperCase().slice(-6)}`;

/**
 * A Server Action is a public endpoint, so the whole payload is validated here with the same schema the client
 * uses. Field errors come back so the form can point at the field instead of showing one vague message.
 */
export async function submitBooking(input: unknown): Promise<BookingResult> {
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<BookingField, string>> = {};
    for (const issue of parsed.error.issues) {
      const f = issue.path[0] as BookingField;
      if (f && !fieldErrors[f]) fieldErrors[f] = issue.message;
    }
    return { ok: false, error: "Some details need a second look before this can be sent.", fieldErrors };
  }
  // ponytail: nothing is delivered from here yet. The confirm screen hands the ticket to the visitor's email app
  // (src/lib/booking.ts) so no request is lost. Send parsed.data to the CRM, inbox or provider here when one exists.
  return { ok: true, ref: makeRef() };
}

export type LeadResult = { ok: true; ref: string } | { ok: false; fieldErrors: Partial<Record<LeadField, string>> };

/** The chat request card and the free check box. Same rule as above: the payload is validated here, whole. */
export async function submitLead(input: unknown): Promise<LeadResult> {
  // Branch on the parse itself, not on the field errors: a payload that is not an object at all (null, a
  // string) fails with an issue that names no field, so it has no field error and would otherwise pass.
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) return { ok: false, fieldErrors: leadErrors(input) };
  // ponytail: nothing is delivered from here yet, same as submitBooking. While brand.leadsDelivered is false
  // the client hands the request over through the visitor's email app (src/lib/booking.ts, leadHandoff).
  // Send parsed.data (never the raw input) to the CRM or inbox here, then set brand.leadsDelivered to true.
  return { ok: true, ref: makeRef() };
}
