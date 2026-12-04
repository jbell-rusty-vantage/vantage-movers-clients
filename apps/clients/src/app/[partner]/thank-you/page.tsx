import { notFound } from "next/navigation";
import { QuoteConfirmation, confirmationMetadata } from "@/components/quote-form/QuoteConfirmation";
import { PARTNERS, PARTNER_SLUGS } from "@/content/partners";

export const metadata = confirmationMetadata;
export const dynamicParams = false;

export function generateStaticParams() {
  return PARTNER_SLUGS.map((partner) => ({ partner }));
}

export default async function PartnerThankYouPage({ params }: { params: Promise<{ partner: string }> }) {
  const { partner } = await params;
  if (!Object.hasOwn(PARTNERS, partner)) notFound();
  return <QuoteConfirmation phone={PARTNERS[partner].phone} />;
}
