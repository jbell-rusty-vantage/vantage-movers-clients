import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Phone } from "@/components/ui/Phone";
import { site } from "@/content/site";
import "./confirmation.css";

export const confirmationMetadata = {
  title: "Quote request received | Vantage Movers",
  robots: { index: false, follow: false },
};

const nextSteps = [
  ["Review your move", "Your coordinator reviews your pickup and destination ZIP codes, move date, and move size."],
  ["Confirm the details", "We’ll call the number you provided to ask what you’re moving and whether you need packing or storage."],
  ["Talk through your quote", "Your coordinator will explain your moving options and pricing. You decide how you’d like to proceed."],
];

export function QuoteConfirmation({ phone = site.phone }: { phone?: string }) {
  return (
    <main className="quote-confirmation">
      <div className="wrap">
        <section className="confirmation-intro" aria-labelledby="confirmation-title">
          <div>
            <p className="confirmation-received"><Icon name="check" size={18} /> Quote request received</p>
            <h1 id="confirmation-title">Thank you for choosing Vantage.</h1>
            <p>A moving coordinator will call you to review your request. Keep your phone nearby so we can talk through the details together.</p>
          </div>
          <div className="confirmation-photo">
            <Image src="/top10/move-planning-call.webp" alt="" fill sizes="(min-width: 760px) 35vw, 100vw" />
          </div>
        </section>

        <section className="confirmation-next" aria-labelledby="next-steps">
          <h2 id="next-steps">What happens next?</h2>
          <ol>
            {nextSteps.map(([title, detail]) => (
              <li key={title}><h3>{title}</h3><p>{detail}</p></li>
            ))}
          </ol>
        </section>

        <section className="confirmation-call" aria-labelledby="call-title">
          <div>
            <h2 id="call-title">Have questions before we call?</h2>
            <p>Speak with a moving specialist now. Your quote is free, with no obligation to book.</p>
          </div>
          <Phone num={phone} label="Speak with a specialist" analyticsLocation="quote_result" />
        </section>
        <p className="confirmation-trust">
          <span><Icon name="shield" /> Licensed moving broker</span>
          <span><Icon name="truck" /> Coordination with licensed and insured carriers</span>
          <Link href="/privacy">How we protect your information</Link>
        </p>
      </div>
    </main>
  );
}
