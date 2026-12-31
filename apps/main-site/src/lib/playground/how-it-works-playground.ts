export const howItWorksColorPresets = {
  production: {
    sectionBg: "#041226",
    taglineColor: "rgba(255, 255, 255, 0.9)",
    topBarBorder: "rgba(255, 255, 255, 0.1)",
    eyebrowBorder: "rgba(255, 192, 46, 0.28)",
    eyebrowBg: "rgba(255, 255, 255, 0.06)",
    eyebrowText: "#ffffff",
    titleColor: "#ffffff",
    titleAccent: "#ffce45",
    stepCircleBorder: "rgba(255, 192, 46, 0.28)",
    stepCircleBg: "rgba(255, 192, 46, 0.12)",
    stepNumberColor: "#ffce45",
    connectorLine: "rgba(255, 192, 46, 0.22)",
    stepTitleColor: "#ffffff",
    stepDescColor: "rgba(203, 213, 225, 0.88)",
    phoneBtnBg: "#ffce45",
    phoneBtnText: "#024799",
  },
};

export type HowItWorksColors = (typeof howItWorksColorPresets)["production"];

export function resolveHowItWorksColors(
  preset: keyof typeof howItWorksColorPresets,
  overrides: Partial<HowItWorksColors>,
): HowItWorksColors {
  return { ...howItWorksColorPresets[preset], ...overrides };
}
