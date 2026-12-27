import { CallLink } from "@/components/ui/CallLink";

export function MovingFaq({ phone }: { phone?: string }) {
  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="wrap faq__grid">
        <header className="section-head faq__intro">
          <p className="section-head__label">FAQ</p>
          <h2 id="faq-title"><span className="nowrap">Moving Questions?</span> <span className="nowrap">We’ve Got Answers.</span></h2>
          <p className="section-head__lede">Everything you need to know before getting started.</p>
        </header>
        <div className="faq__list">
          <details open>
            <summary>How much does a long-distance move cost?</summary>
            <p>Long-distance moves start at $1,899 for qualifying moves. Your estimate depends on your route, what you’re moving, your timing and the services you need.</p>
          </details>
          <details>
            <summary>What do I need to request a quote?</summary>
            <p>Your pickup and destination ZIP codes, your move date, the size of your move and a way to reach you.</p>
          </details>
          <details>
            <summary>Which discounts can I ask about?</summary>
            <p>Senior, Military &amp; Veteran and New Customer discounts. A coordinator checks which ones you qualify for when you speak with them.</p>
          </details>
          <details>
            <summary>Can I get a quote over the phone?</summary>
            <p>Yes. <CallLink phone={phone} location="faq" variant="inline" /> to speak with a move coordinator.</p>
          </details>
          <details>
            <summary>Does Vantage Movers transport my belongings?</summary>
            <p>Vantage Movers LLC is a licensed interstate moving broker. It coordinates and arranges transportation of your household goods by an FMCSA authorized motor carrier. The full disclosure is at the bottom of this page.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
