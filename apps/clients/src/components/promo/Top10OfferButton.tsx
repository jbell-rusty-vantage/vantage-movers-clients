"use client";

import { promo } from "@/content/promo";
import { usePromo } from "./PromoProvider";

export function Top10OfferButton() {
  const { openPromo } = usePromo();
  if (!promo.enabled) return null;
  return (
    <div className="arrival__offer">
      <span>New customer offer</span>
      <p>Save <strong>${promo.amount}</strong> on your moving estimate when you call.</p>
      <button type="button" onClick={openPromo} aria-haspopup="dialog">View offer</button>
    </div>
  );
}
