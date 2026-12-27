import Image from "next/image";
import { CallLink } from "@/components/ui/CallLink";
import { Button } from "@/components/ui/Button";

export function Services({ phone }: { phone?: string }) {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="section-head">
          <p className="section-head__label">Explore Services Offered</p>
          <h2 id="services-title">Whatever the Move, <span className="nowrap">We’ve Got You Covered.</span></h2>
          <p className="section-head__lede">Flexible relocation solutions for every stage of life.</p>
        </header>
        <div className="services__grid">
          <article className="service-lead">
            <figure className="service-lead__photo">
              <Image unoptimized src="/landing/service-long-distance-highway.jpg" width={1024} height={683} loading="lazy" alt="A yellow moving truck travels along a wide interstate highway under a blue sky." />
            </figure>
            <div className="service-lead__body">
              <h3>Long-Distance Moving</h3>
              <p>With our nationwide footprint we have the moving experts and coordinators ready to help you with your long distance moving journey.</p>
              <div className="service-lead__actions">
                <Button className="btn--primary" href="#quote">Get a Free Quote</Button>
                <CallLink phone={phone} location="services" className="btn btn--outline" />
              </div>
            </div>
          </article>
          <ul className="service-list">
            <li className="service">
              <Image unoptimized src="/landing/service-packing.png" width={309} height={215} loading="lazy" alt="Two movers tape a cardboard box shut." />
              <div className="service__body">
                <h3>Packing &amp; Storage</h3>
                <p>Get the full Vantage experience with professional packing and storage services. Your moving team ensures your belongings stay safe during and after moving.</p>
              </div>
            </li>
            <li className="service">
              <Image unoptimized src="/landing/service-office.png" width={308} height={215} loading="lazy" alt="Two people pack up desks and computer equipment in an office." />
              <div className="service__body">
                <h3>Office Moves</h3>
                <p>From large to small we’ll help coordinate and provide the professional movers you need for a smooth office relocation.</p>
              </div>
            </li>
            <li className="service">
              <Image unoptimized src="/landing/service-military.png" width={308} height={215} loading="lazy" alt="A service member in uniform stands with his family outside their home beside an American flag." />
              <div className="service__body">
                <h3>Military Moves</h3>
                <p>Vantage Movers is trusted by thousands of military families. Contact us today to see how we can help you with our military family moving services.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
