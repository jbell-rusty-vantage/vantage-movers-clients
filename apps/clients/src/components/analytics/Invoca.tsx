"use client";

import { useEffect } from "react";
import type { PartnerConfig } from "@/content/partners";

declare global {
  interface Window {
    InvocaTagId?: string;
    Invoca?: { PNAPI?: { run?: () => void } };
  }
}

export function Invoca({ source }: { source: PartnerConfig }) {
  useEffect(() => {
    const tag = source.invocaTagId;
    if (!tag || window.InvocaTagId === tag) return;
    const { hostname, pathname } = window.location;
    // The landing page and its policy pages, e.g. /top10 and /top10/privacy.
    if (pathname.split("/")[1] !== source.slug) return;
    // vantagemoves.com is the live host. vantagequotes.com stays allowed for TBM,
    // whose leads still report that site, but it no longer serves these pages.
    if (hostname !== "vantagemoves.com" &&
        !(hostname === "vantagequotes.com" && source.slug !== "top10")) return;

    window.InvocaTagId = tag;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://solutions.invocacdn.com/js/invoca-latest.min.js";
    document.head.appendChild(script);
  }, [source]);

  return null;
}
