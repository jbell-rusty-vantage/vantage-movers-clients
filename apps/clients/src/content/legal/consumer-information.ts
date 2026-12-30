import type { MovingCarrier } from "@vantage/api-client";
import type { LegalDoc, PolicyContext } from "@/types";
import { site } from "@/content/site";
import { telHref } from "@/lib/format";

const fmcsaSnapshot = (dot: string) =>
  "https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=" +
  encodeURIComponent(dot);

const usdot = site.license.dot.replace(/\D/g, "");

/** Matches the Consumer Information page on vantagehomemovers.com. */
export const consumerInformation = ({ base, phone }: PolicyContext, carriers: MovingCarrier[]): LegalDoc => ({
  slug: "consumer-information",
  title: "Consumer Information",
  description:
    "Learn how Vantage Movers LLC arranges interstate moves, find the carriers in its network and verify their federal registration.",
  lastUpdated: "December 28, 2026",
  heroNote: "Verify Vantage Movers and your assigned carrier.",
  lead: "Vantage Movers LLC is an interstate household goods broker. Use this page to check our registration and the carrier assigned to your move.",
  sections: [
    {
      id: "broker",
      index: "01",
      title: "Who arranges your move?",
      blocks: [
        {
          type: "p",
          html: "We work with a network of independent carriers to arrange transportation. Your assigned carrier provides the truck and crew that pick up, transport and deliver your belongings.",
        },
        {
          type: "p",
          html: `Our office is at ${site.address.line1}, ${site.address.line2}. <a href="${fmcsaSnapshot(usdot)}" target="_blank" rel="noopener noreferrer">Verify Vantage’s broker authority with FMCSA (US${site.license.dot}, ${site.license.mc}).</a>`,
        },
      ],
    },
    {
      id: "verify",
      index: "02",
      title: "How can I verify my carrier?",
      blocks: [
        {
          type: "p",
          html: "Ask your coordinator for the carrier’s legal name and USDOT number. Select it in the list below to open its federal record. Match the name and number to your moving paperwork and check its operating authority for household goods.",
        },
      ],
    },
    {
      id: "carriers",
      index: "03",
      title: "Carriers in our network",
      blocks: carriers.length
        ? [{
            type: "links",
            items: carriers.map((carrier) => ({
              label: carrier.name,
              href: fmcsaSnapshot(carrier.dot_number),
              detail: ["USDOT " + carrier.dot_number, carrier.mc_number && "MC " + carrier.mc_number.replace(/^MC[\s:#-]*/i, "")]
                .filter(Boolean).join(" · "),
            })),
          }]
        : [{ type: "p", html: `For the current carrier list, call <a href="${telHref(phone)}">${phone}</a>.` }],
    },
  ],
  contact: {
    heading: "Questions about your move?",
    bodyHtml: `Call <a href="${telHref(phone)}">${phone}</a> · ${site.hours}<br />Email <a href="mailto:${site.email}">${site.email}</a>`,
    actions: [
      { label: "Get a Free Quote", href: (base || "/") + "#quote", variant: "gold", icon: "arrowRight" },
      { label: "Cancellation Policy", href: base + "/cancellation", variant: "ghost" },
    ],
  },
});
