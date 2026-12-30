/* ============================================================
   Vantage Movers - Shared domain types
   ============================================================ */

/** Semantic icon names mapped to lucide-react in components/ui/Icon.tsx */
export type IconName = "arrowRight" | "check" | "chevronRight" | "clock" | "close" | "info";

export interface SiteConfig {
  name: string;
  /** Single source of truth for the public phone number (placeholder for now). */
  phone: string;
  email: string;
  hours: string;
  address: {
    street: string;
    line1: string;
    line2: string;
  };
  license: {
    label: string;
    dot: string;
    mc: string;
  };
  tagline: string;
  copyrightYear: number;
  /** FMCSA broker disclaimer shown in the footer legal strip. */
  brokerDisclaimer: string;
}

export interface NavLink {
  label: string;
  href: string;
  /** One address for every partner (e.g. PDF documents), so no partner prefix. */
  shared?: boolean;
}

export interface Review {
  name: string;
  detail: string;
  text: string;
  rating: number;
  bbbReview?: boolean;
}

export interface PromoConfig {
  enabled: boolean;
  amount: number;
  inactivitySec: number;
  exitIntent: boolean;
}

interface LegalSection {
  id: string;
  index: string;
  title: string;
  /** Each block is either a paragraph, a bullet list, or a callout. */
  blocks: LegalBlock[];
}

export type LegalBlock =
  | { type: "p"; html: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; html: string }
  | { type: "h3"; text: string }
  | { type: "links"; items: { label: string; href: string; detail: string }[] };

export interface LegalContactAction {
  label: string;
  href: string;
  variant: "gold" | "ghost";
  icon?: IconName;
}

/** The landing page a policy was opened from. */
export interface PolicyContext {
  /** Path prefix, "" on the canonical site or "/top10" for a partner. */
  base: string;
  phone: string;
}

export interface LegalDoc {
  slug: string;
  title: string;
  description: string;
  lastUpdated: string;
  /** Intro line shown in the hero, next to the "last updated" pill. */
  heroNote: string;
  lead: string;
  sections: LegalSection[];
  contact: {
    heading: string;
    bodyHtml: string;
    actions: LegalContactAction[];
  };
}
