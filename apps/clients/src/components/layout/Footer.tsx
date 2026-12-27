"use client";

import { LandingLink } from "./LandingLink";
import { usePathname } from "next/navigation";
import { trackEvent, legalEventForHref } from "@/lib/analytics";
import { site } from "@/content/site";
import { quickLinks } from "@/content/navigation";
import { isLandingPath, resolvePartner } from "@/content/partners";
import { CallLink } from "@/components/ui/CallLink";
import Image from "next/image";

function FooterLink({ href, label, newTab }: { href: string; label: string; newTab?: boolean }) {
  const handleClick = () => {
    const eventName = legalEventForHref(href);
    if (eventName) trackEvent(eventName, { link_location: "footer" });
  };

  if (newTab) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={handleClick}>
        {label}
      </a>
    );
  }
  if (href.startsWith("/")) {
    return (
      <LandingLink href={href} onClick={handleClick}>
        {label}
      </LandingLink>
    );
  }
  return (
    <a href={href} onClick={handleClick}>
      {label}
    </a>
  );
}

export function Footer() {
  const pathname = usePathname();
  const partner = resolvePartner(pathname);
  const phoneNumber = partner.phone ?? site.phone;
  const quoteHref = isLandingPath(pathname) ? "#quote" : `/${partner.slug}#quote`;

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__body">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a href={quoteHref} aria-label="Vantage Movers, go to the quote form">
              <Image unoptimized src="/landing/vantage-movers-logo.png" width={190} height={170} alt="Vantage Movers" />
            </a>
            <p className="broker-id">{site.license.label}<br />{site.license.dot}<br />{site.license.mc}</p>
          </div>
          <dl className="site-footer__contact">
            <div><dt>Corporate Office</dt><dd>{site.address.street}, {site.address.line2}</dd></div>
            <div><dt>Phone</dt><dd><CallLink phone={phoneNumber} location="footer" variant="number" /></dd></div>
            <div><dt>Email</dt><dd><a href={"mailto:" + site.email}>{site.email}</a></dd></div>
          </dl>
        </div>
        <p className="site-footer__disclosure">{site.brokerDisclaimer}</p>
        <div className="site-footer__bottom">
          <p>© {site.copyrightYear} Vantage Movers</p>
          <nav aria-label="Policies and consumer resources">
            <ul className="site-footer__links">
              {quickLinks.map(link => <li key={link.href}><FooterLink {...link} /></li>)}
              {!isLandingPath(pathname) && <li><FooterLink href={quoteHref} label="Get a Quote" /></li>}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
