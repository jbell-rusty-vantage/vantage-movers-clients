import type { LegalDoc, PolicyContext } from "@/types";
import { site } from "@/content/site";

const email = site.email;
const mailto = `mailto:${email}`;
// Existing customers cancel here. Partner numbers are only for new moving calls.
const phone = "(954) 839-6936";
const tel = "tel:+19548396936";

export const cancellationPolicy = ({ base }: PolicyContext): LegalDoc => ({
  slug: "cancellation",
  title: "Cancellation Policy",
  description:
    "Vantage Movers Cancellation Policy — broker fee disclosure, refund terms, and how to submit a cancellation request.",
  lastUpdated: "December 3, 2026",
  heroNote: "Cancellation requests must be made in writing.",
  lead: "If you need to cancel your move, contact Vantage Movers in writing. You can also call us with questions about your broker fee or carrier payments.",
  sections: [
    {
      id: "howto",
      index: "01",
      title: "How to Cancel",
      blocks: [
        {
          type: "p",
          html: `Email your cancellation request to <a href="${mailto}">${email}</a>. For more information, call <a href="${tel}">${phone}</a>.`,
        },
      ],
    },
    {
      id: "brokerfee",
      index: "02",
      title: "Broker Fee Disclosure",
      blocks: [
        {
          type: "p",
          html: "It has been disclosed that the fee collected by Vantage Movers is a <strong>broker fee</strong>. This is our fee for arranging a fully licensed/insured motor carrier to move and handle your household goods and possessions.",
        },
      ],
    },
    {
      id: "carrier",
      index: "03",
      title: "Carrier Charges & Payments",
      blocks: [
        {
          type: "p",
          html: "The carrier charges will be paid <strong>C.O.D.</strong> (unless arranged in advance to pay by credit or debit card) by you, the customer, to the independently owned carrier in two payments. The first half is due upon pickup and the second half is due upon delivery of your household goods at the intended destination address.",
        },
        {
          type: "p",
          html: "Vantage Movers does not participate in the collection of carrier payments, nor do we share in the proceeds of carrier charges.",
        },
      ],
    },
    {
      id: "separate",
      index: "04",
      title: "Separate Transactions",
      blocks: [
        {
          type: "p",
          html: "You are aware that these are separate transactions between you and the carrier, which is a different business entity from Vantage Movers.",
        },
      ],
    },
    {
      id: "nonrefundable",
      index: "05",
      title: "Broker Deposits and Refunds",
      blocks: [
        {
          type: "p",
          html: "Review your written agreement with Vantage Movers for the deposit and refund terms that apply to your booking. If you have questions about a payment, contact us using the details below.",
        },
      ],
    },
    {
      id: "federal",
      index: "06",
      title: "Your Right to Cancel the Bill of Lading",
      blocks: [
        {
          type: "p",
          html: 'Your interstate mover must give you three days after you sign the bill of lading to cancel it without penalty. See <a href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-375/subpart-E/section-375.505#p-375.505(h)" target="_blank" rel="noopener">49 CFR § 375.505(h)</a>.',
        },
      ],
    },
  ],
  contact: {
    heading: "Need help with a cancellation?",
    bodyHtml: `Email <a href="${mailto}">${email}</a><br />Call <a href="${tel}">${phone}</a> · ${site.hours}`,
    actions: [
      { label: "Email Support", href: mailto, variant: "gold", icon: "arrowRight" },
      { label: "Privacy Policy", href: base + "/privacy", variant: "ghost" },
    ],
  },
});
