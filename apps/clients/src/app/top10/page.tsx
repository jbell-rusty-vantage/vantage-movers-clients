import { LandingPage } from "@/components/LandingPage";
import { PARTNERS } from "@/content/partners";
import { getTestimonials } from "@vantage/api-client";

export const metadata = process.env.VERCEL_ENV === "preview"
  ? { robots: { index: false, follow: false } }
  : {};

export default async function Top10Landing() {
  const testimonials = await getTestimonials();
  return <LandingPage source={PARTNERS.top10} testimonials={testimonials} />;
}
