const primaryCtaClasses = {
  yellow: "bg-brand-yellow text-black shadow-cta-yellow",
};

const secondaryCtaClasses = {
  glass:
    "border-[1.5px] border-white/70 bg-[rgba(4,18,38,.58)] text-white shadow-[0_6px_20px_rgba(0,0,0,.28)] backdrop-blur-sm hover:border-white hover:bg-[rgba(4,18,38,.72)]",
};

const secondaryIconCircleClasses = {
  glass: "bg-brand-yellow text-brand-blue",
};

export function resolveHeroPrimaryCtaClasses(style: keyof typeof primaryCtaClasses): string {
  return primaryCtaClasses[style];
}

export function resolveHeroSecondaryCtaClasses(style: keyof typeof secondaryCtaClasses): string {
  return secondaryCtaClasses[style];
}

export function resolveHeroSecondaryIconCircleClasses(
  style: keyof typeof secondaryIconCircleClasses,
): string {
  return secondaryIconCircleClasses[style];
}
