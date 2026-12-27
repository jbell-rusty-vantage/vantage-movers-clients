import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { site } from "@/content/site";
import { LicenseBar } from "@/components/layout/LicenseBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PromoProvider } from "@/components/promo/PromoProvider";
import { BounceTracker } from "@/components/analytics/BounceTracker";
import { archivo } from "@/lib/fonts";

export const metadata: Metadata = {
  title: `${site.name} | Affordable Nationwide Moving Services`,
  description: `Get a free moving estimate from ${site.name}, a licensed nationwide moving broker for long-distance, office, military, packing, storage, and auto transport moves.`,
  applicationName: site.name,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={archivo.variable}
    >
      <body className="antialiased">
        <PromoProvider>
          <div id="top" />
          <LicenseBar />
          <Header />
          {children}
          <Footer />
        </PromoProvider>
        <BounceTracker />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
