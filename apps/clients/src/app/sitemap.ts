import type { MetadataRoute } from "next";
import { POLICY_SLUGS } from "@/components/policy/PolicyRoute";
import { SITE_URL } from "@/content/site";

/** Vantage's own pages. Partner pages repeat them, so they are left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...POLICY_SLUGS].map((path) => ({ url: `${SITE_URL}/${path}` }));
}
