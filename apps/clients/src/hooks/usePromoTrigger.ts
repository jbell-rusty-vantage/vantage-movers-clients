"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PROMO_SEEN_KEY = "vm_promo_seen";
const EXIT_GRACE_MS = 2_000;
const EXIT_INTERIOR_PX = 24;

export interface PromoTriggerOptions {
  /** Start a fresh observation window on route changes. */
  pathname: string;
  /** Seconds of no interaction before firing (0 disables inactivity trigger). */
  inactivitySec?: number;
  /** Fire when the cursor leaves the top of the viewport (desktop). */
  exitIntent?: boolean;
  /** Don't auto-fire again once displayed this session. */
  oncePerSession?: boolean;
  /** Prevent opening while the customer is in a higher-priority flow. */
  shouldSuppress?: () => boolean;
}

/**
 * Promo trigger: fires on exit-intent (desktop) or inactivity, whichever
 * comes first. Shows once per session and never interrupts an active form fill.
 */
export function usePromoTrigger({
  pathname,
  inactivitySec = 35,
  exitIntent = true,
  oncePerSession = true,
  shouldSuppress,
}: PromoTriggerOptions): [boolean, () => void, () => void] {
  const [open, setOpen] = useState(false);
  const fired = useRef(false);

  const openNow = useCallback(() => {
    fired.current = true;
    if (oncePerSession) {
      try {
        sessionStorage.setItem(PROMO_SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
    }
    setOpen(true);
  }, [oncePerSession]);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (oncePerSession) {
      try {
        if (sessionStorage.getItem(PROMO_SEEN_KEY)) fired.current = true;
      } catch {
        /* ignore */
      }
    }

    let timer: ReturnType<typeof setTimeout> | null = null;
    let foregroundSince = 0;
    let mouseWasInside = false;
    const isForeground = () =>
      document.readyState === "complete" && !document.hidden && document.hasFocus();
    const trackExit = exitIntent && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const schedule = () => {
      if (timer) clearTimeout(timer);
      if (isForeground() && !fired.current && inactivitySec > 0) {
        timer = setTimeout(fire, inactivitySec * 1000);
      }
    };

    function fire() {
      if (fired.current || !isForeground()) return;
      if (
        shouldSuppress?.() ||
        document.activeElement?.closest("#quote, input, textarea, select") ||
        document.querySelector('#quote [aria-expanded="true"]')
      ) {
        schedule();
        return;
      }
      openNow();
    }

    const onActivity = () => {
      if (!fired.current) schedule();
    };
    const resetObservation = () => {
      foregroundSince = performance.now();
      mouseWasInside = false;
      schedule();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (trackExit) {
        if (event.pointerType !== "mouse") mouseWasInside = false;
        else if (event.isTrusted && event.clientY >= EXIT_INTERIOR_PX && isForeground()) mouseWasInside = true;
      }
      onActivity();
    };
    const onExit = (event: PointerEvent) => {
      const fromInside = mouseWasInside;
      mouseWasInside = false;
      if (
        fromInside && event.isTrusted && event.pointerType === "mouse" && !event.relatedTarget &&
        event.clientY <= 0 && event.clientX > 0 && event.clientX < window.innerWidth &&
        performance.now() - foregroundSince >= EXIT_GRACE_MS
      ) fire();
    };

    const activityEvents: (keyof WindowEventMap)[] = [
      "pointerdown",
      "click",
      "keydown",
      "input",
      "focusin",
      "focusout",
      "scroll",
      "wheel",
    ];
    // Capture scroll activity inside elements such as the reviews carousel.
    activityEvents.forEach((event) => window.addEventListener(event, onActivity, { passive: true, capture: true }));
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("load", resetObservation);
    window.addEventListener("pageshow", resetObservation);
    window.addEventListener("focus", resetObservation);
    window.addEventListener("blur", resetObservation);
    document.addEventListener("visibilitychange", resetObservation);
    if (trackExit) {
      document.documentElement.addEventListener("pointerleave", onExit);
    }
    resetObservation();

    return () => {
      if (timer) clearTimeout(timer);
      activityEvents.forEach((event) => window.removeEventListener(event, onActivity, true));
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("load", resetObservation);
      window.removeEventListener("pageshow", resetObservation);
      window.removeEventListener("focus", resetObservation);
      window.removeEventListener("blur", resetObservation);
      document.removeEventListener("visibilitychange", resetObservation);
      document.documentElement.removeEventListener("pointerleave", onExit);
    };
  }, [pathname, inactivitySec, exitIntent, oncePerSession, openNow, shouldSuppress]);

  return [open, openNow, close];
}
