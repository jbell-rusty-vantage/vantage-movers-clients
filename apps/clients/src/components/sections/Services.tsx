import { services, servicesIntro } from "@/content/services";
import { resolveSiteImage, type SiteImageKey } from "@/content/images";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { ImageFill } from "@/components/ui/ImageFill";

const SERVICE_IMAGE_KEYS = {
  longdist: "longDistanceMoves",
  storage: "packingStorage",
  office: "officeMoves",
  military: "militaryMoves",
} as const;

function serviceImage(
  service: (typeof services)[number],
  overrides?: Partial<Record<SiteImageKey, string>>,
): string {
  const key = SERVICE_IMAGE_KEYS[service.scene as keyof typeof SERVICE_IMAGE_KEYS];
  return resolveSiteImage((key && overrides?.[key]) ?? service.image ?? "");
}

export interface ServicesProps {
  showIcons?: boolean;
  /** Override service card photos by registry key or public path. */
  images?: Partial<Record<SiteImageKey, string>>;
}

export function Services({ images, showIcons = true }: ServicesProps = {}) {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section__head reveal">
          <Eyebrow center>{servicesIntro.eyebrow}</Eyebrow>
          <h2 id="services-title">{servicesIntro.title}</h2>
          <p>{servicesIntro.body}</p>
        </div>
        <div className="services__grid">
          {services.map((s, i) => (
            <article className="svc reveal" data-d={(i % 3) + 1} key={s.title}>
              <ImageFill
                scene={s.scene}
                src={serviceImage(s, images)}
                alt={s.title}
                sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 25vw"
                className="svc__img"
              />
              <div className="svc__body">
                {showIcons && (
                  <span className="svc__ico">
                    <Icon name={s.icon} />
                  </span>
                )}
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
