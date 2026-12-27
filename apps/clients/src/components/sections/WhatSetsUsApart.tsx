import Image from "next/image";
import { CallLink } from "@/components/ui/CallLink";

export function WhatSetsUsApart({ phone }: { phone?: string }) {
  return (
    <section id="what-sets-us-apart" className="why" aria-labelledby="why-title">
      <div className="wrap why__grid">
        <figure className="why__photo">
          <Image unoptimized src="/landing/couple-with-boxes.jpg" width={743} height={845} loading="lazy" alt="A couple sits on the floor among stacked moving boxes, smiling and looking up at their new home." />
        </figure>
        <div className="why__body">
          <header className="section-head">
            <p className="section-head__label">Why Choose Us</p>
            <h2 id="why-title">Raising the Standard <span className="nowrap">in Moving</span></h2>
            <p className="section-head__lede">At Vantage Movers, we combine personalized service, competitive pricing, and dedicated support to deliver a better moving experience.</p>
          </header>
          <ul className="why__points">
            <li>
              <h3>Personalized service</h3>
              <p>A free, personalized estimate based on your specific relocation needs.</p>
            </li>
            <li>
              <h3>Transparent pricing</h3>
              <p>Accuracy is key. Pricing is based on your distance, inventory, dates, and services.</p>
            </li>
            <li>
              <h3>Dedicated support</h3>
              <p>Customize your services and schedule with a relocation specialist.</p>
            </li>
            <li className="why__cta">
              <p>Speak with a coordinator</p>
              <CallLink phone={phone} location="why" className="btn btn--outline" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
