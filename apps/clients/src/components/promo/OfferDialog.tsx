"use client";

import { useEffect, useRef } from "react";
import { promo } from "@/content/promo";
import { CallLink } from "@/components/ui/CallLink";
import { LandingLink } from "@/components/layout/LandingLink";
import { Icon } from "@/components/ui/Icon";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

type OfferProps = { onClose: () => void; phone?: string; isLanding: boolean; quoteHref: string };

export function OfferDialog({ onClose, phone, isLanding, quoteHref }: OfferProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLockBodyScroll(true);
  useEffect(() => {
    const previousFocus = document.activeElement;
    const element = dialog.current;
    element?.showModal();
    return () => {
      element?.close();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  function resumeQuote() {
    onClose();
    requestAnimationFrame(() => {
      const form = document.getElementById("quote");
      form?.focus({ preventScroll: true });
      form?.scrollIntoView({ block: "start" });
    });
  }

  return (
    <dialog className="offer" ref={dialog} aria-labelledby="offer-title"
      onCancel={onClose} onClick={event => { if (event.target === dialog.current) onClose(); }}>
      <div className="offer__content">
        <button type="button" className="offer__close" onClick={onClose} aria-label="Close offer">
          <Icon name="close" />
        </button>
        <div className="offer__head">
          <p>New customer offer</p>
          <h2 id="offer-title">${promo.amount} off</h2>
          <span>your moving estimate</span>
        </div>
        <div className="offer__body">
          <h3>Claim your savings by phone</h3>
          <p>Mention this offer when you call for your free estimate. Available to new customers only.</p>
          <CallLink location="promo_modal" phone={phone} className="btn btn--primary" />
          {isLanding ? (
            <button className="btn btn--quiet" type="button" onClick={resumeQuote}>Continue with my online quote</button>
          ) : (
            <LandingLink className="btn btn--quiet" href={quoteHref} onClick={onClose}>Get a free online quote</LandingLink>
          )}
        </div>
      </div>
    </dialog>
  );
}
