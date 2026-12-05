import { URGENCY_TEXT } from "@/content/sections";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageFill } from "@/components/ui/ImageFill";

export function PromoBanner() {
  return (
    <section id="top10-pricing" className="banner pricing-banner reveal" aria-labelledby="pricing-title">
      <ImageFill scene="finalcta" alt="" className="banner__bg" showLabel={false} sizes="100vw" overlay />
      <div className="wrap banner__in">
        <Eyebrow center onDark>AFFORDABLE NATIONWIDE RELOCATIONS</Eyebrow>
        <h2 id="pricing-title">Long-distance moves starting at <strong>$1,998</strong></h2>
        <p className="banner__body">Find out how much your next move could cost with a free, personalized estimate.</p>
        <div className="banner__cta">
          <Button variant="gold" size="lg" href="#quote">
            GET A FREE QUOTE
          </Button>
          <span className="urgency">
            <span className="urgency__dot" />
            {URGENCY_TEXT}
          </span>
        </div>
        <p className="pricing-banner__note">Pricing varies based on distance, inventory, dates, and services.</p>
      </div>
    </section>
  );
}
