import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Phone } from "@/components/ui/Phone";
import { whatSetsUsApart } from "@/content/sections";

export function WhatSetsUsApart({ phone }: { phone?: string }) {
  return (
    <section id="what-sets-us-apart" className="sets-apart" aria-labelledby="sets-apart-title">
      <div className="wrap">
        <Eyebrow center>{whatSetsUsApart.eyebrow}</Eyebrow>
        <h2 id="sets-apart-title">{whatSetsUsApart.title}</h2>
        <p className="sets-apart__body">{whatSetsUsApart.body}</p>
        <div className="sets-apart__actions">
          <Phone num={phone} sm analyticsLocation="what_sets_us_apart" />
          <Button variant="gold" href="#quote">{whatSetsUsApart.button}</Button>
        </div>
      </div>
    </section>
  );
}
