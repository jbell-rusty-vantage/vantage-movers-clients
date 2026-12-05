"use client";

import { useEffect, useRef } from "react";
import { promo } from "@/content/promo";
import { site, telHref } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { trackEvent } from "@/lib/analytics";

export function OfferDialog({ onClose, phone = site.phone }: { onClose: () => void; phone?: string }) {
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
    trackEvent("cta_clicked", { cta_location: "promo_modal" });
    onClose();
    requestAnimationFrame(() => {
      const form = document.getElementById("quote");
      form?.focus({ preventScroll: true });
      form?.scrollIntoView({ block: "start" });
    });
  }

  return (
    <dialog className="arrival-dialog" ref={dialog} aria-labelledby="offer-title"
      onCancel={onClose} onClick={(event) => { if (event.target === dialog.current) onClose(); }}>
      <div className="arrival-dialog__inside">
        <button type="button" className="arrival-dialog__close" onClick={onClose} aria-label="Close offer"><Icon name="close" /></button>
        <div className="arrival-dialog__photo">
          <p>New customer offer</p>
          <h2 id="offer-title">${promo.amount} <em>off</em></h2>
          <span>your moving estimate</span>
        </div>
        <div className="arrival-dialog__body">
          <h3>Claim your savings by phone</h3>
          <p>Mention this offer when you call for your free estimate. Available to new customers only.</p>
          <a href={telHref(phone)} onClick={() => trackEvent("phone_clicked", { link_location: "promo_modal" })}>
            <Icon name="phone" size={18} /> Call {phone}
          </a>
          <button type="button" onClick={resumeQuote}>Continue with my online quote</button>
        </div>
      </div>
    </dialog>
  );
}
