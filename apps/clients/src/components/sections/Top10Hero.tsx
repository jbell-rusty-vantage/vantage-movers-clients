import Image from "next/image";
import { Suspense } from "react";
import { PARTNERS } from "@/content/partners";
import { QuoteForm } from "@/components/quote-form/QuoteForm";
import { QuoteFormSkeleton } from "@/components/quote-form/QuoteFormSkeleton";
import { Top10OfferButton } from "@/components/promo/Top10OfferButton";

export function Top10Hero() {
  const source = PARTNERS.top10;
  return (
    <section className="arrival" aria-labelledby="arrival-title">
      <div className="wrap arrival__grid">
        <div className="arrival__story">
          <Image src="/top10/home-arrival.webp" alt="" fill preload
            sizes="(max-width: 800px) 100vw, (max-width: 1280px) 55vw, 730px" />
          <div className="arrival__copy">
            <p className="arrival__label">Long-distance moving</p>
            <h1 id="arrival-title">Make yourself<br /><em>at home.</em></h1>
            <p>Moving to a new state? Tell us where you’re headed. A Vantage coordinator will help you plan the route, packing and pickup.</p>
            <a className="arrival__jump" href="#quote">Start my free quote</a>
          </div>
        </div>
        <div id="quote" className="arrival__quote" tabIndex={-1}>
          <Suspense fallback={<QuoteFormSkeleton compact />}>
            <QuoteForm compact heading="Get your free moving quote" sourceCompany={source.sourceCompany}
              sourceCompanySite={source.sourceCompanySite} phone={source.phone} />
          </Suspense>
        </div>
      </div>
      <Top10OfferButton />
    </section>
  );
}
