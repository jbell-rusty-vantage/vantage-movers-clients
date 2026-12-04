"use client";

import { cn } from "@vantage/utils";
import { telHref } from "@/lib/format";
import { trackEvent } from "@/lib/analytics";
import { site } from "@/content/site";
import { Icon } from "./Icon";

const variantLabels = {
  "call-now": "Call now",
  "call-team": "Call our team",
} as const;

export interface PhoneProps {
  num?: string;
  label?: string;
  dark?: boolean;
  sm?: boolean;
  variant?: keyof typeof variantLabels;
  className?: string;
  analyticsLocation?: string;
}

export function Phone({
  num = site.phone,
  label,
  dark,
  sm,
  variant,
  className,
  analyticsLocation = "site_phone",
}: PhoneProps) {
  const actionLabel = variant ? variantLabels[variant] : label;
  return (
    <a
      href={telHref(num)}
      className={cn("phone", dark && "on-dark", sm && "phone--sm", variant && `phone--${variant}`, className)}
      aria-label={`${variant ? variantLabels[variant] : "Call"} ${num}`}
      onClick={() => trackEvent("phone_clicked", { link_location: analyticsLocation })}
    >
      <span className="phone__icon" aria-hidden="true">
        {variant === "call-now" ? (
          <svg viewBox="0 0 32 32" fill="currentColor">
            <path d="M6.8 5.5c.9-.7 2.1-.6 2.8.5l2.3 3.8c.5.9.4 1.8-.3 2.5l-1.9 1.9c1.3 3.1 4.2 6 7.4 7.4l1.9-2c.7-.7 1.7-.8 2.5-.3l3.8 2.4c1.1.7 1.3 1.8.6 2.9-1.5 2.4-3.4 4-5.8 3.8-7.3-.7-17-10.6-17.7-17.6-.2-2.2 1.8-4.1 4.4-5.3Z" />
            <path d="M17 2a14 14 0 0 1 13 13M17 6.5a9.5 9.5 0 0 1 8.5 8.5M17 11a5 5 0 0 1 4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        ) : <Icon name="phone" />}
      </span>
      <span className="phone__text">
        {actionLabel && <span className="phone__label">{actionLabel}</span>}
        <span className="phone__num">{num}</span>
      </span>
    </a>
  );
}
