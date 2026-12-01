import { LandingPage } from "@/components/LandingPage";
import { PARTNERS } from "@/content/partners";
import { getTestimonials } from "@vantage/api-client";
import Script from "next/script";
import { Top10Hero } from "@/components/sections/Top10Hero";

export const metadata = process.env.VERCEL_ENV === "preview"
  ? { robots: { index: false, follow: false } }
  : {};

export default async function Top10Landing() {
  const testimonials = await getTestimonials();
  return (
    <>
      <LandingPage
        source={PARTNERS.top10}
        testimonials={testimonials}
        heroSection={<Top10Hero />}
        images={{
          expertiseBanner: "/top10/move-planning-call.webp",
          longDistanceMoves: "/top10/new-city-arrival.webp",
        }}
      />
      <Script id="top10-invoca" strategy="afterInteractive">
        {`
          if (location.hostname === 'vantagemoves.com' && /^\\/top10\\/?$/.test(location.pathname)) {
            window.InvocaTagId = '1666/0059077809';
            var tag = document.createElement('script');
            tag.async = true;
            tag.src = 'https://solutions.invocacdn.com/js/invoca-latest.min.js';
            document.head.appendChild(tag);
          }
        `}
      </Script>
    </>
  );
}
