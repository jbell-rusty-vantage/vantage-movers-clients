import localFont from "next/font/local";

/*
 * Every font file is stored in ../fonts, so a build never depends on Google Fonts.
 * Fetching them at build time failed at random. The files are Google's own Latin
 * subsets, and each covers the whole weight range below.
 */

/** Site-wide display font (nav, section headings, CTAs outside hero): Bricolage Grotesque. */
export const siteDisplayFont = localFont({
  src: "../fonts/BricolageGrotesque-latin.woff2",
  weight: "500 800",
  variable: "--font-display",
  display: "swap",
});

/** Site-wide body font: Hanken Grotesk. */
export const siteBodyFont = localFont({
  src: "../fonts/HankenGrotesk-latin.woff2",
  weight: "400 700",
  variable: "--font-body",
  display: "swap",
});

/** Hero heading font: Red Hat Display. */
export const heroHeadingFont = localFont({
  src: "../fonts/RedHatDisplay-latin.woff2",
  weight: "600 800",
  display: "swap",
});

/** Hero body copy font: Manrope. */
export const heroBodyFont = localFont({
  src: "../fonts/Manrope-latin.woff2",
  weight: "400 700",
  display: "swap",
});

/** Testimonials body font: Source Sans 3. */
export const testimonialsBodyFont = localFont({
  src: "../fonts/SourceSans3-variable.ttf",
  weight: "200 900",
  display: "swap",
});
