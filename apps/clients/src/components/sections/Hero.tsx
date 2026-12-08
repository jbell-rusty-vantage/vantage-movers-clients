import Image from "next/image";
import { Suspense, type CSSProperties } from "react";
import type { PartnerConfig } from "@/content/partners";
import { resolveSiteImage, SITE_IMAGES } from "@/content/images";
import { trustSignals } from "@/content/hero";
import { trustStrip } from "@/content/sections";
import { QuoteForm } from "@/components/quote-form/QuoteForm";
import { QuoteFormSkeleton } from "@/components/quote-form/QuoteFormSkeleton";
import { Icon } from "@/components/ui/Icon";
import { TrustLogos } from "./TrustStrip";

export type HeroLayout = "overlay" | "split";

export interface HeroProps {
  source: PartnerConfig;
  layout?: HeroLayout;
  phone?: string;
  backgroundImage?: string;
  overlayOpacity?: number;
  imageBrightness?: number;
  imagePosition?: string;
  imagePositionLg?: string;
}

export function Hero({
  source,
  layout = "overlay",
  phone = source.phone,
  backgroundImage = SITE_IMAGES.hero,
  overlayOpacity,
  imageBrightness,
  imagePosition,
  imagePositionLg,
}: HeroProps) {
  const quoteFirstOnMobile = source.slug === "";
  const style = {
    "--arrival-overlay": overlayOpacity,
    "--arrival-brightness": imageBrightness,
    "--arrival-position": imagePosition,
    "--arrival-position-lg": imagePositionLg,
  } as CSSProperties;
  const photo = (
    <Image
      alt=""
      src={resolveSiteImage(backgroundImage)}
      className="arrival__image"
      fill
      preload
      sizes={layout === "overlay" ? "100vw" : "(max-width: 800px) 100vw, (max-width: 1280px) 55vw, 730px"}
    />
  );
  const quote = (
    <div id="quote" className="arrival__quote" tabIndex={-1}>
      <Suspense fallback={<QuoteFormSkeleton compact />}>
        <QuoteForm
          compact
          sourceCompany={source.sourceCompany}
          sourceCompanySite={source.sourceCompanySite}
          phone={phone}
        />
      </Suspense>
    </div>
  );

  return (
    <section
      className={`arrival arrival--${layout}${quoteFirstOnMobile ? " arrival--quote-first" : ""}`}
      style={style}
      aria-labelledby="arrival-title"
    >
      {layout === "overlay" && (
        <div className="arrival__backdrop" aria-hidden="true">
          <div className="arrival__scene">{photo}</div>
        </div>
      )}
      <div className="wrap arrival__grid">
        {quoteFirstOnMobile && quote}
        <div className="arrival__story">
          {layout === "split" && photo}
          <div className="arrival__copy">
            <div className="arrival__intro">
              <h1 id="arrival-title">Quality Moving.<br /><em>Smarter Pricing.</em></h1>
              <p>Personalized residential, corporate, and military relocation services at competitive nationwide rates.</p>
            </div>
            <div className="arrival__trust">
              <p className="arrival__trust-title">Nationwide service. Personalized experience.</p>
              <ul className="arrival__signals">
                {trustSignals.map(({ label, detail, icon }) => (
                  <li key={label}>
                    <span className="arrival__signal-icon" aria-hidden="true">
                      {icon === "star" ? "★★★★★" : <Icon name={icon} size={20} />}
                    </span>
                    <strong>{label}</strong>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              <p className="arrival__trust-title">{trustStrip.label}</p>
              <div className="arrival__logos"><TrustLogos /></div>
            </div>
            <a className="arrival__jump" href="#quote">Start my free quote</a>
          </div>
        </div>
        {!quoteFirstOnMobile && quote}
      </div>
    </section>
  );
}
