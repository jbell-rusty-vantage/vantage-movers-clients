import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { CallLink } from "@/components/ui/CallLink";
import { LandingLink } from "@/components/layout/LandingLink";
import { partnerPath, type PartnerConfig } from "@/content/partners";
import "./confirmation.css";

export const confirmationMetadata = {
  title: "Quote request received | Vantage Movers",
  robots: { index: false, follow: false },
};

const nextSteps = [
  ["Review your move", "We’ll review your route, move date and the size of your home or office."],
  ["Confirm the details", "Your coordinator will call to ask about your belongings and any packing or storage needs."],
  ["Reserve Your Move", "Review your quote, choose your pickup window, and get your move on the schedule."],
];

export function QuoteConfirmation({ source }: { source: PartnerConfig }) {
  return (
    <main className="landing-page quote-confirmation">
      <section className="hero" aria-labelledby="confirmation-title">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="confirmation-received"><Icon name="check" /> Quote request received</p>
            <h1 id="confirmation-title">Thank you for choosing Vantage.</h1>
            <div className="confirmation-call">
              <h2>To speak with a dedicated coordinator now and receive <strong>$500 off</strong> your move:</h2>
              <CallLink phone={source.phone} location="quote_result" className="btn btn--primary" />
            </div>
          </div>
          <figure className="hero__photo">
            <div className="crop crop--hero">
              <Image unoptimized preload src="/landing/couple-with-boxes.jpg" alt="A couple relaxing in their new home."
                width={743} height={845} />
            </div>
          </figure>
          <section className="hero__panel quote confirmation-next" aria-labelledby="next-steps">
            <header className="section-head"><h2 id="next-steps">What happens next?</h2></header>
            <ol>
              {nextSteps.map(([title, detail], index) => (
                <li key={title}>
                  <span className="steps__dot" aria-hidden="true">{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </section>
      <div className="wrap confirmation-trust">
        <LandingLink href={partnerPath(source, "/privacy")}>How we protect your information</LandingLink>
      </div>
    </main>
  );
}
