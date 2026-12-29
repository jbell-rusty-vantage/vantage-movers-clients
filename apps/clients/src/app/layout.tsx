import type { Metadata } from "next";
import { SiteAnalytics } from "@/components/analytics/SiteAnalytics";
import "./globals.css";
import { SITE_URL, site } from "@/content/site";
import { LicenseBar } from "@/components/layout/LicenseBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PromoProvider } from "@/components/promo/PromoProvider";
import { archivo } from "@/lib/fonts";
import { RESTORE_HASH_PARAMETERS } from "@/lib/hash-parameters";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${site.name} | Affordable Nationwide Moving Services`,
  description: `Get a free moving estimate from ${site.name}, a licensed nationwide moving broker for long-distance, office, military, packing, storage, and auto transport moves.`,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary_large_image" },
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
        <script dangerouslySetInnerHTML={{ __html: RESTORE_HASH_PARAMETERS }} />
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
