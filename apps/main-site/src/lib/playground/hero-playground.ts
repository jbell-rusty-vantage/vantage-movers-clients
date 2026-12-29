/** Returns a CSS filter string scaled by strength (0–100). */
export function resolveHeroImageFilter(effect: "muted", strength: number): string {
  const t = strength / 100;
  return {
    muted: `saturate(${100 - Math.round(t * 28)}%) brightness(${100 - Math.round(t * 10)}%)`,
  }[effect];
}

/** Returns a CSS background; opacity is 0–100. */
export function resolveHeroOverlayBackground(style: "solidBlue", opacity: number): string {
  return { solidBlue: `rgba(2, 71, 153, ${opacity / 100})` }[style];
}

export const heroContentColorPresets = {
  highContrast: {
    headline: "#ffffff",
    paragraph: "#ffffff",
    supporting: "#ffffff",
    stats: "#ffffff",
    statsLabel: "#ffffff",
  },
} as const;

export const heroTextShadowStyles = {
  strong: "0 2px 24px rgba(0, 0, 0, 0.65), 0 1px 4px rgba(0, 0, 0, 0.4)",
} as const;

export const heroBodyTextShadowStyles = {
  strong: "0 2px 14px rgba(0, 0, 0, 0.55)",
} as const;
