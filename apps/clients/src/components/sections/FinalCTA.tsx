import { finalCta } from "@/content/sections";
import { site } from "@/content/site";
import { telHref } from "@/lib/format";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ImageFill } from "@/components/ui/ImageFill";

export function FinalCTA({ phone }: { phone?: string } = {}) {
  const phoneNumber = phone ?? site.phone;

  return (
    <section id="final-estimate" className="finalcta" aria-labelledby="final-estimate-title">
      <ImageFill scene="finalcta" className="banner__bg" showLabel={false} showMotif={false} overlay />
      <div className="wrap finalcta__in">
        <Eyebrow center onDark>{finalCta.intro}</Eyebrow>
        <h2 id="final-estimate-title">{finalCta.title}</h2>
        <a className="finalcta__coordinator" href={telHref(phoneNumber)}>{finalCta.prompt}</a>
        <div className="finalcta__actions">
          <a className="finalcta__number" href={telHref(phoneNumber)} aria-label={`Call ${phoneNumber}`}>
            <Icon name="phone" width={18} height={18} aria-hidden="true" />
            {phoneNumber}
          </a>
          <span className="finalcta__or">OR</span>
          <Button variant="gold" href="#quote">{finalCta.button}</Button>
        </div>
      </div>
    </section>
  );
}
