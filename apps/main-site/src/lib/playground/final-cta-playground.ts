export const finalCtaColorPresets = {
  production: {
    gradientStart: "#1763cf",
    gradientEnd: "#024799",
    badgeBorder: "rgba(255, 192, 46, 0.4)",
    badgeBg: "rgba(255, 192, 46, 0.18)",
    badgeText: "#ffc02e",
    titleColor: "#ffffff",
    bodyColor: "rgba(255, 255, 255, 0.88)",
    primaryBtnBg: "#ffc02e",
    primaryBtnText: "#000000",
    secondaryBtnBorder: "rgba(255, 255, 255, 0.5)",
    secondaryBtnText: "#ffffff",
  },
};

export type FinalCtaColors = (typeof finalCtaColorPresets)["production"];

export function resolveFinalCtaColors(
  preset: keyof typeof finalCtaColorPresets,
  overrides: Partial<FinalCtaColors>,
): FinalCtaColors {
  return { ...finalCtaColorPresets[preset], ...overrides };
}
