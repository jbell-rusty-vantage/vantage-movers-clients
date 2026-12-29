"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { isLandingPath, resolvePartner } from "@/content/partners";
import { useStickyHeader } from "@/hooks/useStickyHeader";
import { CallLink } from "@/components/ui/CallLink";

export function Header() {
  const stuck = useStickyHeader();
  const pathname = usePathname();
  const partner = resolvePartner(pathname);
  const quoteHref = isLandingPath(pathname) ? "#quote" : "/" + partner.slug + "#quote";

  return (
    <>
      <a className="skip-link" href={quoteHref}>Skip to the quote form</a>
      <header className={stuck ? "site-header is-stuck" : "site-header"}>
        <div className="wrap site-header__row">
          <div className="site-header__brand">
            <a className="site-header__logo" href={quoteHref} aria-label="Vantage Movers, go to the quote form">
              <Image unoptimized src="/landing/vantage-movers-wordmark.svg" width={301} height={86} alt="Vantage Movers" />
            </a>
            {partner.logo && (
              <Image unoptimized className="partner-slot" src={partner.logo} alt={partner.alt ?? partner.name}
                width={partner.logoWidth} height={partner.logoHeight} />
            )}
          </div>
          <CallLink phone={partner.phone} location="header" className="btn btn--outline site-header__call" variant="header" />
        </div>
      </header>
    </>
  );
}
