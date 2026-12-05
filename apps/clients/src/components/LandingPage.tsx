import type { PartnerConfig } from "@/content/partners";
import { SITE_IMAGES, type SiteImageKey } from "@/content/images";
import type { Testimonial } from "@vantage/api-client";
import { Hero, type HeroLayout } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { OfferButton } from "@/components/promo/OfferButton";
import { Services } from "@/components/sections/Services";
import { MovingSteps } from "@/components/sections/MovingSteps";
import { MovingFaq } from "@/components/sections/MovingFaq";
import { PromoBanner } from "@/components/sections/PromoBanner";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhatSetsUsApart } from "@/components/sections/WhatSetsUsApart";
import { MovingSavings } from "@/components/sections/MovingSavings";
import { FinalCTA } from "@/components/sections/FinalCTA";

export interface LandingPageProps {
  /** Lead source resolved from the URL segment (partner or canonical site). */
  source: PartnerConfig;
  /** Overlay spans the entire hero. Split places the photo next to the quote card. */
  heroLayout?: HeroLayout;
  /** Live testimonials from vantage-main-server (empty -> static fallback). */
  testimonials: Testimonial[];
  /** Source-specific phone number for visible call CTAs. */
  phone?: string;
  /** Override section photos by registry key or public path/filename. */
  images?: Partial<Record<SiteImageKey, string>>;
  /** Dark gradient over hero photo (0–1). Lower = brighter. */
  heroOverlayOpacity?: number;
  /** Hero photo brightness (1 = normal). */
  heroImageBrightness?: number;
  /** Hero photo object-position. */
  heroImagePosition?: string;
  /** Hero object-position at ≥1550px. */
  heroImagePositionLg?: string;
}

/**
 * The full Vantage Movers landing page, abstracted so it can render at any URL
 * path. The `source` prop carries the partner/lead-source company (driving the
 * quote form's `source_company`) and `testimonials` are server-fetched.
 */
export function LandingPage({
  source,
  testimonials,
  phone,
  images,
  heroLayout,
  heroOverlayOpacity,
  heroImageBrightness,
  heroImagePosition,
  heroImagePositionLg,
}: LandingPageProps) {
  const resolved = { ...SITE_IMAGES, ...images };
  const phoneNumber = phone ?? source.phone;

  return (
    <main className="landing-page">
      <Hero
        layout={heroLayout}
        source={source}
        phone={phoneNumber}
        backgroundImage={resolved.hero}
        overlayOpacity={heroOverlayOpacity}
        imageBrightness={heroImageBrightness}
        imagePosition={heroImagePosition}
        imagePositionLg={heroImagePositionLg}
      />
      <TrustStrip />
      <OfferButton />
      <Testimonials items={testimonials} />
      <WhatSetsUsApart phone={phoneNumber} />
      <PromoBanner />
      <MovingSavings />
      <OfferButton />
      <Services
        showIcons={false}
        images={{
          longDistanceMoves: resolved.longDistanceMoves,
          packingStorage: resolved.packingStorage,
          officeMoves: resolved.officeMoves,
          militaryMoves: resolved.militaryMoves,
        }}
      />
      <MovingSteps phone={phoneNumber} />
      <MovingFaq />
      <FinalCTA phone={phoneNumber} />
    </main>
  );
}
