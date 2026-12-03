"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PROMO_SEEN_KEY = "vm_promo_seen";
const EXIT_INTENT_TOP_PX = 8;

export interface PromoTriggerOptions {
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

    const schedule = () => {
      if (timer) clearTimeout(timer);
      if (!document.hidden && !fired.current && inactivitySec > 0) {
        timer = setTimeout(fire, inactivitySec * 1000);
      }
    };

    function fire() {
      if (fired.current || document.hidden) return;
      if (
        shouldSuppress?.() ||
        document.activeElement?.closest(".qf, input, textarea, select") ||
        document.querySelector('.qf [aria-expanded="true"]')
      ) {
        schedule();
        return;
      }
      openNow();
    }

    const onActivity = () => {
      if (!fired.current) schedule();
    };
    const onExit = (e: MouseEvent) => {
      if (e.clientY > EXIT_INTENT_TOP_PX) return;

      // Some browsers/extensions provide a relatedTarget when crossing browser
      // chrome. Only ignore the event when the pointer is still inside the page.
      if (e.relatedTarget instanceof Node && document.documentElement.contains(e.relatedTarget)) {
        return;
      }

      fire();
    };

    const acts: (keyof WindowEventMap)[] = [
      "mousemove",
      "mousedown",
      "keydown",
      "input",
      "focusin",
      "scroll",
      "touchstart",
      "wheel",
    ];
    acts.forEach((a) => window.addEventListener(a, onActivity, { passive: true }));
    document.addEventListener("visibilitychange", schedule);
    if (exitIntent && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.addEventListener("mouseout", onExit);
      document.documentElement.addEventListener("mouseleave", onExit);
    }
    schedule();

    return () => {
      if (timer) clearTimeout(timer);
      acts.forEach((a) => window.removeEventListener(a, onActivity));
      document.removeEventListener("visibilitychange", schedule);
      document.removeEventListener("mouseout", onExit);
      document.documentElement.removeEventListener("mouseleave", onExit);
    };
  }, [inactivitySec, exitIntent, oncePerSession, openNow, shouldSuppress]);

  return [open, openNow, close];
}
