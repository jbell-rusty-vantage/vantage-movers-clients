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
    if (pathname.replace(/\/$/, "") !== "/" + source.slug) return;
    // The reporting site for TBM is still vantagequotes.com. The shared
    // Clients deployment also serves both TBM campaigns on vantagemoves.com.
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
