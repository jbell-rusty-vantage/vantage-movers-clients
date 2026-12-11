import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "How Moving Estimates Work",
  description: "Understand how the carrier prices your interstate move, what a written estimate covers and which charges you pay to Vantage and the carrier.",
  alternates: { canonical: "/how-moving-estimates-work" },
};

export default function MovingEstimatesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="bg-cream text-ink">
        <header className="bg-brand-blue py-10 text-white">
          <Container>
            <Link href="/consumer-information" className="text-sm font-semibold text-white! underline">Consumer information and carrier list</Link>
            <h1 className="mt-5 font-display text-[clamp(36px,5vw,60px)] leading-tight font-extrabold">How moving estimates work</h1>
          </Container>
        </header>
        <Container className="py-10">
          <article className="max-w-3xl space-y-8 leading-relaxed text-ink-soft [&_a]:text-brand-blue [&_a]:underline [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brand-blue">
            <section>
              <h2>What happens after I request a quote?</h2>
              <p>Vantage Movers LLC is a household-goods broker. When you request a quote, a coordinator reviews your pickup and delivery locations, move date, inventory and requested services. The carrier provides the crew and transports your shipment. A written estimate issued on the carrier’s behalf identifies the shipment and services covered.</p>
            </section>
            <section>
              <h2>What determines the price?</h2>
              <p>The estimate uses the carrier’s published tariff, its schedule of rates and rules. The route, shipment size, packing, storage and access at both addresses can affect which rates apply. You can ask the carrier for a copy of its tariff to inspect before you book.</p>
              <p className="mt-3">Say a full-size moving truck can reach your pickup address, but your new building only admits smaller vehicles. The carrier may need a shuttle to make the delivery. Tell your coordinator about the access restriction and ask where the shuttle service and its charge appear in the written estimate.</p>
            </section>
            <section>
              <h2>Which kind of estimate am I signing?</h2>
              <p>A <strong>binding estimate</strong> fixes the price for the goods and services it lists. If you add items or request more services, discuss any change with the carrier and get the agreed terms in writing before loading.</p>
              <p className="mt-3">A <strong>non-binding estimate</strong> projects the cost. Final charges depend on the shipment’s actual weight, the services provided and the carrier’s tariff. Check the estimate type on your own paperwork. <a href="https://www.fmcsa.dot.gov/protect-your-move/how-to/subpartD">Read FMCSA’s guide to written estimates.</a></p>
            </section>
            <section>
              <h2>Whom do I pay?</h2>
              <p>Vantage collects a broker fee for arranging transportation. The independent carrier collects its charges for the move. Before booking, ask for the amount payable to each company, when each payment is due and which services each amount covers. Review the <Link href="/terms">website terms</Link> and <Link href="/cancellation">cancellation and broker fee policy</Link> alongside your written agreement.</p>
            </section>
          </article>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
