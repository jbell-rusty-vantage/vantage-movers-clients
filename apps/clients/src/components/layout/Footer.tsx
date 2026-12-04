"use client";

import { LandingLink } from "./LandingLink";
import { usePathname } from "next/navigation";
import { trackEvent, legalEventForHref } from "@/lib/analytics";
import { site } from "@/content/site";
import { quickLinks } from "@/content/navigation";
import { isLandingPath, resolvePartner } from "@/content/partners";
import { telHref } from "@/lib/format";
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
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__brand">
            <LandingLink href="/" aria-label={site.name}>
              <Image src="/vantagelogo.svg" width={200} height={160} alt="" />
            </LandingLink>
            <p>
              {site.license.label}<br />
              {site.license.dot}<br />
              {site.license.mc}
            </p>
          </div>
          <div className="footer__contact">
            <h2>Corporate Office</h2>
            <address>{site.address.street},<br />{site.address.line2}</address>
          </div>
          <div className="footer__contact">
            <h2>Phone</h2>
            <a href={telHref(phoneNumber)} onClick={() => trackEvent("phone_clicked", { link_location: "footer" })}>
              {phoneNumber}
            </a>
          </div>
          <div className="footer__contact">
            <h2>Email</h2>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
        <p className="footer__disc">{site.brokerDisclaimer}</p>
        <nav aria-label="Footer" className="footer__links">
          <span>© {site.copyrightYear} {site.name}</span>
          {quickLinks.map(link => <FooterLink key={link.href} {...link} />)}
          <FooterLink href={quoteHref} label="Get a Quote" />
        </nav>
      </div>
    </footer>
  );
}
