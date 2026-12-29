export const coverageColorPresets = {
  highContrast: {
    sectionBg: "#ffffff",
    headingColor: "#022f66",
    bodyColor: "#334155",
    detailCardBg: "#fffdf5",
    detailCardBorder: "#ffce45",
    detailIconBg: "#022f66",
    detailIconColor: "#ffce45",
    detailTitleColor: "#022f66",
    ctaBg: "#022f66",
    ctaText: "#ffffff",
    mapPanelBg: "#fffdf5",
    mapPanelBorder: "#ffe08a",
    mapInnerBg: "linear-gradient(to bottom right, #ffffff, #fff8e7, rgba(255, 206, 69, 0.25))",
    mapDefaultFill: "#ffffff",
    mapDefaultStroke: "#cbd5e1",
    mapHoverFill: "#1763cf",
    mapHoverStroke: "#024799",
    mapActiveFill: "#022f66",
    mapActiveStroke: "#ffb800",
    mapActiveLabel: "#ffb800",
    mapHoverLabel: "#ffffff",
    mapDefaultLabel: "#334155",
  },
};

export type CoverageColors = (typeof coverageColorPresets)["highContrast"];

export function resolveCoverageColors(
  preset: keyof typeof coverageColorPresets,
  overrides: Partial<CoverageColors>,
): CoverageColors {
  return { ...coverageColorPresets[preset], ...overrides };
}
