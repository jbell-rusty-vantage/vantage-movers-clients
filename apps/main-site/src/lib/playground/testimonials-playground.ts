export const cardSizeWidths = {
  default: "clamp(300px, 30vw, 390px)",
} as const;

export type StarStyleId = "filled" | "outline" | "soft";

export const starColorPresets = {
  gold: { fill: "#D4A017", stroke: "#D4A017" },
  amber: { fill: "#F59E0B", stroke: "#F59E0B" },
};

export function resolveStarColors(preset: keyof typeof starColorPresets) {
  return starColorPresets[preset];
}
