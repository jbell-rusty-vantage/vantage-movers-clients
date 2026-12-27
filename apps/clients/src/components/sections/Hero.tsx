import Image from "next/image";
import { CallLink } from "@/components/ui/CallLink";
import type { PartnerConfig } from "@/content/partners";
import { QuoteForm } from "@/components/quote-form/QuoteForm";

export function Hero({ source }: { source: PartnerConfig }) {
  const { phone } = source;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <h1 id="hero-title">Get Your Free <span className="nowrap">Long-Distance</span> Moving Quote</h1>
          <p className="hero__lede">Let’s make your move easy.<span className="hero__lede-more"> See why Vantage Movers is the premier choice in state to state moving services.</span></p>
          <p className="hero__call">
            <CallLink phone={phone} location="hero" className="call-link call-link--stack" variant="hero" />
          </p>
        </div>

        <div className="hero__panel" id="quote" tabIndex={-1}>
          <QuoteForm source={source} />
        </div>

        <figure className="hero__photo">
          <div className="crop crop--hero">
            <Image unoptimized preload src="/landing/hero-family-moving-box.jpg" width={1600} height={1359} alt="A boy cheers with his arms in the air as his parents push him across their new home in a moving box." />
          </div>
          <Image unoptimized className="seal" src="/landing/best-moving-service-provider.svg" width={260} height={260} alt="Best Moving Service Provider" />
        </figure>
      </div>
    </section>
  );
}
