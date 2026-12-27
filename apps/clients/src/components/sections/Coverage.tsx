import Image from "next/image";
import { CallLink } from "@/components/ui/CallLink";
import { Button } from "@/components/ui/Button";

export function Coverage({ phone }: { phone?: string }) {
  return (
    <section className="coverage" aria-labelledby="coverage-title">
      <div className="wrap coverage__grid">
        <header className="section-head coverage__head">
          <p className="section-head__label">Nationwide Coverage</p>
          <h2 id="coverage-title">Nationwide Service. <span className="nowrap">Personalized Experience.</span></h2>
        </header>
        <div className="coverage__body">
          <p className="coverage__lede">Vantage Movers coordinates long-distance relocations nationwide, including Alaska and Hawaii.</p>
          <p className="coverage__note">Find out how much your next move could cost with a free, personalized estimate.</p>
        </div>
        <figure className="coverage__map">
          <Image unoptimized src="/landing/us-map.svg" width={975} height={610} loading="lazy" alt="Map of the United States showing all 50 states, including Alaska and Hawaii." />
          <figcaption className="coverage__caption">All 50 states</figcaption>
        </figure>
        <div className="coverage__actions">
          <Button className="btn--primary" href="#quote">Get a Free Quote</Button>
          <CallLink phone={phone} location="coverage" className="coverage__call" />
        </div>
      </div>
    </section>
  );
}
