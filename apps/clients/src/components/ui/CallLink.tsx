"use client";

import { useEffect, type ReactNode } from "react";
import { trackPhoneClick } from "@/lib/analytics";
import { telHref } from "@/lib/format";
import { site } from "@/content/site";

function PhoneIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02L6.6 10.8z"/>
    </svg>
  );
}

type CallProps = {
  phone?: string;
  location: string;
  className?: string;
  variant?: "header" | "hero" | "number" | "inline" | "button";
};

export function CallLink({ phone = site.phone, location, className, variant = "button" }: CallProps) {
  // Invoca replaces numbers once, when its script loads. Links added later (the
  // offer and the confirmation page) would keep the untracked number without this.
  useEffect(() => {
    try {
      window.Invoca?.PNAPI?.run?.();
    } catch {
      // Call tracking must never break a working phone link.
    }
  }, [phone]);
  const number = <span data-phone-text="">{phone}</span>;
  let content: ReactNode;
  switch (variant) {
    case "header":
      content = <>
        <PhoneIcon />
        <span className="site-header__call-word">Call&nbsp;</span>
        <span className="site-header__call-number">{number}</span>
      </>;
      break;
    case "hero":
      content = <>
        <span className="call-link__icon"><PhoneIcon /></span>
        <span className="call-link__text">
          <span className="call-link__number">Call {number}</span>
          <span className="hero__call-note">to speak with a dedicated moving coordinator</span>
        </span>
      </>;
      break;
    case "number":
      content = number;
      break;
    default:
      content = <>{variant === "button" && <PhoneIcon />}Call {number}</>;
  }
  return (
    <a
      className={className}
      href={telHref(phone)}
      aria-label={variant === "header" ? "Call " + phone : undefined}
      onClick={() => trackPhoneClick(location)}
    >
      {content}
    </a>
  );
}
