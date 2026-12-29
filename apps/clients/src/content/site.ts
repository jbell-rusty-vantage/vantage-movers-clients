import type { SiteConfig } from "@/types";

/** Public address of these landing pages. */
export const SITE_URL = "https://vantagemoves.com";
/** The separate organic site, @vantage/main-site. */
export const MAIN_SITE_URL = "https://www.vantagehomemovers.com";

const street = "1880 N Congress Ave";

/**
 * Central site configuration. This is the single place to update brand
 * details, the public phone number, license numbers, and the footer
 * disclaimer.
 */
export const site: SiteConfig = {
  name: "Vantage Home Movers",
  phone: "(888) 477-9232",
  email: "support@vantagehomemovers.com",
  hours: "Mon–Sun · 8am–11pm",
  address: {
    street,
    line1: `${street} Ste 401A`,
    line2: "Boynton Beach, FL 33426",
  },
  license: {
    label: "Licensed Moving Broker",
    dot: "DOT: 4078939",
    mc: "MC: 1551322",
  },
  tagline: "Nationwide Moving Network",
  copyrightYear: 2026,
  brokerDisclaimer:
    "Please note that a properly licensed interstate broker, such as Vantage Movers LLC, is not a motor carrier and will not transport an individual shipper’s household goods, but will coordinate and arrange for the transportation of household goods by an FMCSA authorized motor carrier, whose charges will be determined by its published tariff. All estimated charges and final actual charges will be based upon the carrier’s tariff which is available for inspection from the carrier upon reasonable request. (*) 70% OFF on Tariff Rates.",
};

/** tel: href helper kept here so the formatting rule lives with the config. */
export const telHref = (phone: string = site.phone) =>
  `tel:${phone.replace(/[^0-9]/g, "")}`;
