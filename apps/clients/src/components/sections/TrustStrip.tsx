import Image from "next/image";
import { trustStrip } from "@/content/sections";

export function TrustLogos() {
  return (
    <>
      {trustStrip.logos.map((l) => (
        <span
          key={l.src}
          className={`trustlogo${l.imgClass ? ` trustlogo--${l.imgClass}` : ""}`}
        >
          <Image
            className={`trustlogo__img${l.imgClass ? ` trustlogo__img--${l.imgClass}` : ""}`}
            src={l.src}
            alt={l.alt}
            width={l.width}
            height={l.height}
          />
        </span>
      ))}
    </>
  );
}

export const top10TrustLabel = "As featured and trusted on";

export function TrustStrip({ top10 = false }: { top10?: boolean }) {
  return (
    <div className={top10 ? "truststrip truststrip--top10" : "truststrip"}>
      <div className="wrap truststrip__in reveal">
        <span className="truststrip__label">{top10 ? top10TrustLabel : trustStrip.label}</span>
        <div className="truststrip__viewport">
          {/* Track rendered 3x for a seamless loop. */}
          <div className="truststrip__track">
            <TrustLogos />
            <TrustLogos />
            <TrustLogos />
          </div>
        </div>
      </div>
    </div>
  );
}
