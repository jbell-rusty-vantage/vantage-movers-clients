import { promoBanner, URGENCY_TEXT } from "@/content/sections";
import { Banner } from "./Banner";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageFill } from "@/components/ui/ImageFill";
import type { SceneName } from "@/types";

export function PromoBanner({ top10 = false, scene = promoBanner.scene }: { top10?: boolean; scene?: SceneName } = {}) {
  const actions = (
    <>
      <Button variant="gold" size="lg" href="#quote">
        {top10 ? "GET A FREE QUOTE" : "GET QUOTE"}
      </Button>
      <span className="urgency">
        <span className="urgency__dot" />
        {URGENCY_TEXT}
      </span>
    </>
  );

  if (!top10) return <Banner content={{ ...promoBanner, scene }}>{actions}</Banner>;

  return (
    <section id="top10-pricing" className="banner top10-pricing reveal" aria-labelledby="top10-pricing-title">
      <ImageFill scene="finalcta" alt="" className="banner__bg" showLabel={false} sizes="100vw" overlay />
      <div className="wrap banner__in">
        <Eyebrow center onDark>AFFORDABLE NATIONWIDE RELOCATIONS</Eyebrow>
        <h2 id="top10-pricing-title">Long-distance moves starting at <strong>$1,998</strong></h2>
        <p className="banner__body">Find out how much your next move could cost with a free, personalized estimate.</p>
        <div className="banner__cta">{actions}</div>
        <p className="top10-pricing__note">Pricing varies based on distance, inventory, dates, and services.</p>
      </div>
    </section>
  );
}
