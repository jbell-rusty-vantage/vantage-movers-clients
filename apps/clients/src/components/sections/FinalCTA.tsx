import { finalCta } from "@/content/sections";
import { site } from "@/content/site";
import { telHref } from "@/lib/format";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";

export function FinalCTA({ phone }: { phone?: string } = {}) {
  const phoneNumber = phone ?? site.phone;

  return (
    <section id="final-estimate" className="finalcta" aria-labelledby="final-estimate-title">
      <div className="wrap finalcta__in">
        <Eyebrow center>{finalCta.intro}</Eyebrow>
        <h2 id="final-estimate-title">{finalCta.title}</h2>
        <p className="finalcta__prompt">{finalCta.prompt}</p>
        <a className="finalcta__number" href={telHref(phoneNumber)}>{phoneNumber}</a>
        <Button variant="gold" size="lg" href="#quote">
          {finalCta.button}
        </Button>
      </div>
    </section>
  );
}
