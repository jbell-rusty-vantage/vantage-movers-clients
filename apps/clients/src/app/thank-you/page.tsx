import { QuoteConfirmation, confirmationMetadata } from "@/components/quote-form/QuoteConfirmation";
import { MAIN_SITE } from "@/content/partners";

export const metadata = confirmationMetadata;

export default function ThankYouPage() {
  return <QuoteConfirmation phone={MAIN_SITE.phone} />;
}
