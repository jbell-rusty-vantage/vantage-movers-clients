import type { Testimonial } from "@vantage/api-client";
import type { PartnerConfig } from "@/content/partners";
import { Invoca } from "./analytics/Invoca";
import { Hero } from "./sections/Hero";
import { TrustStrip } from "./sections/TrustStrip";
import { Services } from "./sections/Services";
import { Testimonials } from "./sections/Testimonials";
import { WhatSetsUsApart } from "./sections/WhatSetsUsApart";
import { Coverage } from "./sections/Coverage";
import { MovingSavings } from "./sections/MovingSavings";
import { MovingFaq } from "./sections/MovingFaq";
import { FinalCTA } from "./sections/FinalCTA";

interface LandingPageProps {
  source: PartnerConfig;
  testimonials: Testimonial[];
}

export function LandingPage({ source, testimonials }: LandingPageProps) {
  return (
    <main className="landing-page">
      <Hero source={source} />
      <TrustStrip />
      <Services phone={source.phone} />
      <Testimonials items={testimonials} />
      <WhatSetsUsApart phone={source.phone} />
      <Coverage phone={source.phone} />
      <MovingSavings phone={source.phone} />
      <MovingFaq phone={source.phone} />
      <FinalCTA phone={source.phone} />
      <Invoca source={source} />
    </main>
  );
}
