import { DollarSign, Headphones, Package, Truck, Users } from "lucide-react";

export const whyVantageIcons = {
  headphones: Headphones,
  users: Users,
  "dollar-sign": DollarSign,
  truck: Truck,
  package: Package,
} as const;

export type WhyVantageIconId = keyof typeof whyVantageIcons;

export const whyVantageColorPresets = {
  navyCta: {
    sectionBg: "#faf6ef",
    headingColor: "#024799",
    cardBg: "#ffffff",
    cardBorder: "#e8e0d4",
    cardTitleColor: "#024799",
    cardDescColor: "#64748b",
    iconWrapperBg: "#fff3d1",
    iconColor: "#1763cf",
    ctaGradientStart: "#022f66",
    ctaGradientEnd: "#041226",
    ctaTitleColor: "#ffffff",
    ctaBodyColor: "rgba(203, 213, 225, 0.92)",
    ctaButtonBg: "#ffce45",
    ctaButtonText: "#022f66",
  },
};

export type WhyVantageColors = (typeof whyVantageColorPresets)["navyCta"];

export function resolveWhyVantageColors(
  preset: keyof typeof whyVantageColorPresets,
  overrides: Partial<WhyVantageColors>,
): WhyVantageColors {
  return { ...whyVantageColorPresets[preset], ...overrides };
}
