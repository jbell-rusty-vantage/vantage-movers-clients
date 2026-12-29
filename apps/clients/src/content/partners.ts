import { site } from "@/content/site";

/**
 * Lead-source / partner configuration.
 *
 * Each landing-page URL segment maps to a partner company: the slug determines
 * which logo is juxtaposed with the Vantage Home Movers logo in the header and which
 * `source_company` is sent to vantage-main-server when a form lead is captured.
 *
 * The bare root (`/`) is the canonical Vantage site (`main_site`) and renders no
 * partner logo. `source_company` values must match the server's `SOURCE_COMPANIES`
 * union (see vantage-main-server/api/config/domain/sources.ts).
 */

export type SourceCompany =
  | "tbm_leads"
  | "tbm_prime_leads"
  | "top10_leads"
  | "main_site";

export interface PartnerConfig {
  /** URL segment, "" for the canonical root. */
  slug: string;
  /** Display name of the partner / source company. */
  name: string;
  /** Value sent to the API as `source_company`. */
  sourceCompany: SourceCompany;
  /** Origin site recorded as `source_company_site`. */
  sourceCompanySite: string;
  /** Partner logo path under /public, omitted for the canonical site. */
  logo?: string;
  /** Source-specific public phone number, defaults to the site phone when omitted. */
  phone?: string;
  /** Intrinsic logo width (px) for next/image. */
  logoWidth?: number;
  /** Intrinsic logo height (px) for next/image. */
  logoHeight?: number;
  /** Public Invoca tag for this page's own number, loaded on its landing and policy pages. */
  invocaTagId?: string;
  /** Accessible label for the partner logo. */
  alt?: string;
}

export const MAIN_SITE: PartnerConfig = {
  slug: "",
  name: "Vantage Home Movers",
  sourceCompany: "main_site",
  sourceCompanySite: "vantagequotes.com",
  phone: site.phone,
};

export const PARTNERS: Record<string, PartnerConfig> = {
  tbm: {
    slug: "tbm",
    name: "TBM",
    sourceCompany: "tbm_leads",
    sourceCompanySite: "vantagequotes.com/tbm",
    phone: "(888) 316-4387",
    invocaTagId: "2054/1311993143",
    logo: "/partnerlogos/tbm_leads.svg",
    logoWidth: 190,
    logoHeight: 50,
    alt: "Best Moving",
  },
  "tbm-primes": {
    slug: "tbm-primes",
    name: "TBM Prime",
    sourceCompany: "tbm_prime_leads",
    sourceCompanySite: "vantagequotes.com/tbm-primes",
    phone: "(888) 308-3612",
    invocaTagId: "2054/1745759082",
    logo: "/partnerlogos/prime_moving_experts.svg",
    logoWidth: 175,
    logoHeight: 30,
    alt: "Prime Moving Experts",
  },
  top10: {
    slug: "top10",
    name: "Top 10",
    sourceCompany: "top10_leads",
    sourceCompanySite: "vantagemoves.com/top10",
    phone: "(888) 724-0625",
    invocaTagId: "1666/0059077809",
    logo: "/Top10-New-Logo.svg",
    logoWidth: 300,
    logoHeight: 54,
    alt: "Top 10 Movers",
  },
};

/** All partner slugs that have a dedicated landing route. */
export const PARTNER_SLUGS = Object.keys(PARTNERS);

/** Keep a visitor inside the landing page they came from, e.g. "/top10/privacy". */
export function partnerPath(partner: PartnerConfig, path: string) {
  return (partner.slug && "/" + partner.slug) + path;
}

export function isLandingPath(pathname: string) {
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  // Vercel renders "/" as "/index" when it refreshes the cached page. Treating that as
  // another page made the server HTML differ from the browser's and broke hydration.
  return slug === "" || slug === "index" || PARTNER_SLUGS.includes(slug);
}

/**
 * Resolve a partner config from a pathname (e.g. "/tbm/") or a bare slug
 * (e.g. "tbm"). Unknown / root paths resolve to the canonical Vantage site.
 */
export function resolvePartner(input: string | null | undefined): PartnerConfig {
  if (!input) {
    return MAIN_SITE;
  }
  const slug = input.replace(/^\/+|\/+$/g, "").split("/")[0]?.toLowerCase() ?? "";
  return PARTNERS[slug] ?? MAIN_SITE;
}
