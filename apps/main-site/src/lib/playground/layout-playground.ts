/** Tailwind classes for the corner sizes defined as --radius-* in globals.css. */
export const radiusClasses = {
  none: "rounded-none",
  md2: "rounded-md2",
  lg2: "rounded-lg2",
  card: "rounded-card",
  full: "rounded-full",
} as const;

/** Base vertical padding and gap, in px. */
export const spacingScale = {
  default: { py: 9, gap: 18 },
} as const;
