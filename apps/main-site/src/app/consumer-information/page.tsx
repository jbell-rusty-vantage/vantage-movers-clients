import type { Metadata } from "next";
import Link from "next/link";
import { getMovingCarriers } from "@vantage/api-client";
import { ArrowLeft } from "lucide-react";
import { ScrollToPageTop } from "@/components/interactive/ScrollToPageTop";
import { Header } from "@/components/layout/Header";
import { MovingCarriersSection } from "@/components/layout/MovingCarriersSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";
import { business, fmcsaSnapshotUrl } from "@/lib/content";
import { heroBodyFont, heroHeadingFont } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Consumer Information",
  description: "Learn how Vantage Movers LLC arranges interstate moves, find the carriers in its network and verify their federal registration.",
  alternates: {
    canonical: "/consumer-information",
  },
};

export default async function ConsumerInformationPage() {
  const carriers = await getMovingCarriers().catch((error) => {
    console.error("[main-site moving-carriers]", error);
    return [];
  });

  return (
    <>
      <ScrollToPageTop />
      <Header />
      <main className={`bg-cream ${heroBodyFont.className}`}>
        <section className="bg-brand-blue py-10 text-white sm:py-12">
          <Container>
            <Link
              href="/"
              className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-white! no-underline hover:text-white! hover:underline"
            >
              <ArrowLeft className="size-4" strokeWidth={2.4} aria-hidden />
              Back to Home
            </Link>
            <h1
              className={`text-[clamp(38px,5vw,64px)] leading-[1.02] font-extrabold tracking-[-0.02em] ${heroHeadingFont.className}`}
            >
              Consumer Information
            </h1>
          </Container>
        </section>
        <Container className="py-10">
          <div className="max-w-3xl space-y-4 leading-relaxed text-ink-soft">
            <h2 className="font-display text-2xl font-bold text-brand-blue">Who arranges your move?</h2>
            <p>{business.legalName} is an interstate household-goods broker. We work with a network of independent carriers to arrange transportation. Your assigned carrier provides the truck and crew that pick up, transport and deliver your belongings.</p>
            <p>Our office is at {business.address.join(", ")}. <a className="text-brand-blue underline" href={fmcsaSnapshotUrl(business.dot)}>Verify Vantage’s broker authority with FMCSA (USDOT {business.dot}, MC {business.mc}).</a></p>
            <h2 className="pt-3 font-display text-2xl font-bold text-brand-blue">How can I verify my carrier?</h2>
            <p>Ask your coordinator for the carrier’s legal name and USDOT number. Select its USDOT number in the list below to open its federal record. Match the name and number to your moving paperwork and check its operating authority for household goods.</p>
            <p><Link className="text-brand-blue underline" href="/how-moving-estimates-work">How moving estimates work</Link></p>
            {carriers.length === 0 && <p>For the current carrier list, call <a className="text-brand-blue underline" href={business.phoneHref}>{business.phoneDisplay}</a>.</p>}
          </div>
        </Container>
        <MovingCarriersSection carriers={carriers} />
      </main>
      <SiteFooter />
    </>
  );
}
