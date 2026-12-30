export const footerColorPresets = {
  light: {
    footerBg: "#ffffff",
    headingColor: "#024799",
    bodyColor: "#1f2937",
    mutedColor: "#64748b",
    linkColor: "#111827",
    linkHoverColor: "#1763cf",
    borderColor: "#ece4d6",
    phoneColor: "#024799",
  },
};

export type FooterColors = (typeof footerColorPresets)["light"];

export function resolveFooterColors(
  preset: keyof typeof footerColorPresets,
  overrides: Partial<FooterColors>,
): FooterColors {
  return { ...footerColorPresets[preset], ...overrides };
}

/** Padding and gaps in px. */
export const footerPaddingScale = {
  default: { pt: 64, pb: 32, gridGap: 40, sectionGap: 32 },
} as const;
