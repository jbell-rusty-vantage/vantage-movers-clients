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
  "get_movers_leads",
  "main_site",
] as const;

const requestSchema = quoteFormSchema.extend({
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
    ...(fromTop10Landing && { post_to_granot: true }),
    sms_consent: sms_consent ?? quote.smsConsent,
  };

  const leadResult = await createFormLead(leadPayload, fromTop10Landing ? "api/v1/form-leads" : undefined);
  if (!leadResult.ok) {
    console.error(
      `[quote] form lead create failed (${leadResult.status}): ${leadResult.error}`,
    );
    if (fromTop10Landing) {
      return NextResponse.json({ leadCaptured: false }, { status: 502 });
    }
  }

  const result = estimate(quote);
  return NextResponse.json({ ...result, leadCaptured: leadResult.ok });
}
