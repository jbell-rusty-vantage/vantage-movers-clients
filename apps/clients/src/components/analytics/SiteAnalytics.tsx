"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { filterMeasurement } from "@/lib/analytics";

export function SiteAnalytics() {
  return (
    <>
      <Analytics beforeSend={filterMeasurement} />
      <SpeedInsights beforeSend={filterMeasurement} />
    </>
  );
}
