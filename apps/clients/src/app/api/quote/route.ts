import { NextResponse } from "next/server";
import { z } from "zod";
import { quoteFormSchema } from "@/schemas/quote-form.schema";
import { estimate } from "@/lib/estimate";
import { createFormLead, type CreateFormLeadInput } from "@vantage/api-client";
import { PARTNERS } from "@/content/partners";
import { normalizeTop10Reference } from "@/lib/partner-reference";

/** Source companies the API recognizes; anything else falls back to main_site. */
const SOURCE_COMPANIES = [
  "tbm_leads",
  "tbm_prime_leads",
  "top10_leads",
  "get_movers_leads", // /getmovers is retired; pages opened before that can still submit.
  "main_site",
] as const;

/**
 * The form already checks the date against the visitor's own calendar. This
 * runs in UTC, where a U.S. evening is already tomorrow, so allow any date that
 * is still today somewhere (UTC-12) instead of rejecting a same-day move.
 */
const moveDateSchema = z.iso.date().refine(
  (date) => date >= new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString().slice(0, 10),
  "Move date can't be in the past",
);

const requestSchema = quoteFormSchema.extend({
  date: moveDateSchema,
  source_company: z.string().trim().optional(),
  source_company_site: z.string().trim().optional(),
  ref_no: z.string().optional().catch(undefined),
  sms_consent: z.boolean().optional(),
  smsConsent: z.boolean().optional().default(false), // Older forms sent camelCase.
});

function normalizeSourceCompany(value?: string): string {
  if (value && (SOURCE_COMPANIES as readonly string[]).includes(value)) {
    return value;
  }
  return "main_site";
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: z.treeifyError(parsed.error) },
      { status: 400 },
    );
  }

  const { source_company, source_company_site, ref_no, sms_consent, ...quote } =
    parsed.data;
  const sourceCompany = normalizeSourceCompany(source_company);
  const fromTop10Landing = sourceCompany === PARTNERS.top10.sourceCompany;
  const reference = fromTop10Landing ? normalizeTop10Reference(ref_no) : ref_no?.trim();

  const leadPayload: CreateFormLeadInput = {
    source_company: sourceCompany,
    source_company_site: fromTop10Landing ? PARTNERS.top10.sourceCompanySite : source_company_site,
    name: quote.name,
    email: quote.email,
    phone_number: quote.phone,
    pickup_zip: quote.pickup,
    destination_zip: quote.dest,
    move_size: quote.size,
    move_date: quote.date,
    ...(reference && { ref_no: reference }),
    // Nothing else sends these leads to Granot, so every landing page must ask.
    post_to_granot: true,
    sms_consent: sms_consent ?? quote.smsConsent,
  };

  // Pinned for every partner. The FORM_LEAD_ROUTE override once pointed Production
  // at the server's test intake, which rejects or discards real leads.
  const leadResult = await createFormLead(leadPayload, "api/v1/form-leads");
  if (!leadResult.ok) {
    console.error(
      `[quote] form lead create failed (${leadResult.status}): ${leadResult.error}`,
    );
    return NextResponse.json({ leadCaptured: false }, { status: 502 });
  }

  const result = estimate(quote);
  return NextResponse.json({ ...result, leadCaptured: true });
}
