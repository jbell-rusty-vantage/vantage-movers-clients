import Image from "next/image";
import type { CSSProperties } from "react";

export function TrustStrip() {
  return (
    <section className="featured" aria-labelledby="featured-title">
      <div className="wrap featured__row">
        <h2 className="featured__title" id="featured-title">Trusted and featured on:</h2>
        <ul className="featured__logos">
          <li><Image unoptimized src="/Top10-New-Logo.svg" width={300} height={54} alt="Top 10 Movers" style={{ "--h": 0.86 } as CSSProperties} /></li>
          <li><Image unoptimized src="/partnerlogos/tbm_leads.svg" width={190} height={50} alt="Best Moving" style={{ "--h": 1.12 } as CSSProperties} /></li>
          <li><Image unoptimized src="/partnerlogos/convoice.svg" width={99} height={30} alt="Consumer Voice" style={{ "--h": 1 } as CSSProperties} /></li>
          <li><Image unoptimized src="/partnerlogos/getmovers.svg" width={456} height={44} alt="Get Movers" style={{ "--h": 0.72 } as CSSProperties} /></li>
          <li><Image unoptimized src="/partnerlogos/prime_moving_experts.svg" width={175} height={30} alt="Moving Experts" style={{ "--h": 1 } as CSSProperties} /></li>
        </ul>
      </div>
    </section>
  );
}
