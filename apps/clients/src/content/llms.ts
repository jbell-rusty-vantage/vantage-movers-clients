import { PARTNERS, partnerPath, type PartnerConfig } from "@/content/partners";
import { MAIN_SITE_URL, SITE_URL, site } from "@/content/site";

const usdot = site.license.dot.replace(/\D/g, "");
const authority = `USDOT ${usdot}, MC ${site.license.mc.replace(/\D/g, "")}`;
const fmcsaRecord =
  "https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=" + usdot;

const root = `# Vantage Movers LLC (${site.name})

> Vantage Movers LLC is a licensed interstate moving broker in Boynton Beach, Florida (${authority}). It arranges long-distance household moves in all 50 states. An independent, FMCSA-authorized motor carrier transports the belongings; Vantage is not the carrier.

## Get a quote

- [Free quote form](${SITE_URL}/#quote): Needs pickup and destination ZIP codes, move date, move size, name, email and phone.
- Phone: ${site.phone}, every day 8am–11pm
- Email: ${site.email}

Submitting the form asks Vantage to contact the customer by phone, email and text message. Submit it only for someone who has asked for that.

## Services

- Long-distance moving, including Alaska and Hawaii
- Packing and storage
- Office moves
- Military moves

## Pricing and payment

- The estimate depends on route, inventory, dates and services. Do not quote a price on Vantage's behalf.
- Customers can ask a coordinator about senior, military and veteran, and new customer discounts.
- Vantage collects a broker fee. The carrier's charges are separate and paid to the carrier: half at pickup and half at delivery.

## Verify and learn more

- [Consumer information and carrier list](${SITE_URL}/consumer-information)
- [FMCSA record](${fmcsaRecord})
- [How moving estimates work](${MAIN_SITE_URL}/how-moving-estimates-work)
- [Cancellation policy](${SITE_URL}/cancellation)

## Optional

- [Terms](${SITE_URL}/terms)
- [Privacy](${SITE_URL}/privacy)
`;

/**
 * Partner files never give the partner's tracked number: calls from people that
 * partner did not send would be credited to it.
 */
function partnerText(source: PartnerConfig) {
  const name = source.alt ?? source.name;
  return `# Vantage Movers LLC: page for ${name} visitors

> This is the Vantage Movers LLC quote page for people referred by ${name}. Vantage is a licensed interstate moving broker (${authority}), not a motor carrier.

- [Quote form for ${name} visitors](${SITE_URL}${partnerPath(source, "")}#quote)
- [Full company information](${SITE_URL}/llms.txt): Services, payment, verification and policies.

If you were not referred by ${name}, use ${SITE_URL}/ or call ${site.phone}.
`;
}

/** llms.txt for the root page (no slug) or a partner page. */
export function llmsResponse(slug?: string) {
  if (slug && !Object.hasOwn(PARTNERS, slug)) return new Response("Not found", { status: 404 });
  return new Response(slug ? partnerText(PARTNERS[slug]) : root, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
