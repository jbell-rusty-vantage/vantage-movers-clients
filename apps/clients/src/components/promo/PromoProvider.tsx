"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { promo } from "@/content/promo";
import { isLandingPath, resolvePartner } from "@/content/partners";
import { usePromoTrigger } from "@/hooks/usePromoTrigger";
import { PromoModal } from "./PromoModal";
import { OfferDialog } from "./OfferDialog";

interface PromoContextValue {
  openPromo: () => void;
  setPromoSuppressed: (suppressed: boolean) => void;
}

const PromoContext = createContext<PromoContextValue | null>(null);

/** Access the promo controls (e.g. to open the modal manually). */
export function usePromo() {
  const ctx = useContext(PromoContext);
  if (!ctx) throw new Error("usePromo must be used within <PromoProvider>");
  return ctx;
}

export function PromoProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const partner = resolvePartner(pathname);
  const phoneNumber = partner.phone;
  const isLanding = isLandingPath(pathname);
  const isHomepage = pathname === "/";
  const promoEnabled = promo.enabled && !pathname.endsWith("/thank-you");
  const idleSeconds = isHomepage || (isLanding && partner.slug === "top10") ? 10 : promo.inactivitySec;
  const previousPathname = useRef(pathname);
  const promoSuppressedRef = useRef(false);
  const shouldSuppressPromo = useCallback(() => promoSuppressedRef.current, []);
  const updatePromoSuppressed = useCallback((suppressed: boolean) => {
    promoSuppressedRef.current = suppressed;
  }, []);
  const [open, openNow, close] = usePromoTrigger({
    pathname,
    inactivitySec: promoEnabled ? idleSeconds : 0,
    exitIntent: promoEnabled && promo.exitIntent && !isHomepage,
    shouldSuppress: shouldSuppressPromo,
  });
  const contextValue = useMemo(
    () => ({ openPromo: openNow, setPromoSuppressed: updatePromoSuppressed }),
    [openNow, updatePromoSuppressed],
  );

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname;
      if (open) close();
    }
  }, [close, open, pathname]);

  return (
    <PromoContext.Provider value={contextValue}>
      {children}
      {promoEnabled && isLanding && open && (
        <OfferDialog phone={phoneNumber} onClose={close} />
      )}
      {promoEnabled && !isLanding && (
        <PromoModal
          open={open}
          onClose={close}
          amount={promo.amount}
          urgencyText={promo.urgencyText}
          phone={phoneNumber}
        />
      )}
    </PromoContext.Provider>
  );
}
