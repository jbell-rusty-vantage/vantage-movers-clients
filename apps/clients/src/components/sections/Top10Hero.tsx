import Image from "next/image";
import { Suspense } from "react";
import { PARTNERS } from "@/content/partners";
import { QuoteForm } from "@/components/quote-form/QuoteForm";
import { QuoteFormSkeleton } from "@/components/quote-form/QuoteFormSkeleton";
import { Icon } from "@/components/ui/Icon";
import { top10TrustLabel, TrustLogos } from "./TrustStrip";

const trustSignals = [
  { label: "Customer Rated", detail: "Verified reviews", icon: "star" },
  { label: "All 50 States", detail: "Nationwide coverage", icon: "pin" },
  { label: "Dedicated Support", detail: "Relocation specialists", icon: "headset" },
  { label: "Transparent Pricing", detail: "Accuracy is Key", icon: "check" },
] as const;

export function Top10Hero() {
  const source = PARTNERS.top10;
  return (
    <section className="arrival" aria-labelledby="arrival-title">
      <div className="wrap arrival__grid">
        <div className="arrival__story">
          <Image src="/top10/home-arrival.webp" alt="" fill preload
            sizes="(max-width: 800px) 100vw, (max-width: 1280px) 55vw, 730px" />
          <div className="arrival__copy">
            <h1 id="arrival-title">Quality Moving.<br /><em>Smarter Pricing.</em></h1>
            <p>Personalized residential, corporate, and military relocation services at competitive nationwide rates.</p>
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
              <p className="arrival__trust-title">{top10TrustLabel}</p>
              <div className="arrival__logos"><TrustLogos /></div>
            </div>
            <a className="arrival__jump" href="#quote">Start my free quote</a>
          </div>
        </div>
        <div id="quote" className="arrival__quote" tabIndex={-1}>
          <Suspense fallback={<QuoteFormSkeleton compact />}>
            <QuoteForm compact top10 heading="Get your free moving quote" sourceCompany={source.sourceCompany}
              sourceCompanySite={source.sourceCompanySite} phone={source.phone} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
