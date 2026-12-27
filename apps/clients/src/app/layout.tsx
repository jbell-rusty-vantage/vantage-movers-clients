import type { Metadata } from "next";
import { SiteAnalytics } from "@/components/analytics/SiteAnalytics";
import "./globals.css";
import { site } from "@/content/site";
import { LicenseBar } from "@/components/layout/LicenseBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PromoProvider } from "@/components/promo/PromoProvider";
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
        <SiteAnalytics />
      </body>
    </html>
  );
}
