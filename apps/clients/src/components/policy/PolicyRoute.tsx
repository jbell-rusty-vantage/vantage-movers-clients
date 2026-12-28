import type { Metadata } from "next";
import { getMovingCarriers } from "@vantage/api-client";
import type { LegalDoc, PolicyContext } from "@/types";
import { MAIN_SITE, partnerPath, type PartnerConfig } from "@/content/partners";
import { site } from "@/content/site";
import { cancellationPolicy } from "@/content/legal/cancellation";
import { consumerInformation } from "@/content/legal/consumer-information";
import { privacyPolicy } from "@/content/legal/privacy";
import { smsPrivacyPolicy } from "@/content/legal/sms-privacy";
import { smsTerms } from "@/content/legal/sms-terms";
import { termsConditions } from "@/content/legal/terms";
import { Invoca } from "@/components/analytics/Invoca";
import { PolicyPage } from "./PolicyPage";

const policies = {
  privacy: privacyPolicy,
  terms: termsConditions,
  "sms-privacy": smsPrivacyPolicy,
  "sms-terms": smsTerms,
  cancellation: cancellationPolicy,
  "consumer-information": async (context: PolicyContext) => consumerInformation(context, await getMovingCarriers()),
} satisfies Record<string, (context: PolicyContext) => LegalDoc | Promise<LegalDoc>>;

export type PolicySlug = keyof typeof policies;
export const POLICY_SLUGS = Object.keys(policies) as PolicySlug[];

function getPolicy(slug: PolicySlug, source: PartnerConfig) {
  // Policies opened from a partner page show that partner's number.
  const phone = source.slug ? source.phone ?? site.phone : site.phone;
  return policies[slug]({ base: partnerPath(source, ""), phone });
}

export async function policyMetadata(slug: PolicySlug, source = MAIN_SITE): Promise<Metadata> {
  const { title, description } = await getPolicy(slug, source);
  return {
    title: `${title} — ${site.name}`,
    description,
    // Partner copies repeat the canonical policies.
    ...(source.slug && { robots: { index: false, follow: true } }),
  };
}

export async function PolicyRoute({ slug, source = MAIN_SITE }: { slug: PolicySlug; source?: PartnerConfig }) {
  return (
    <>
      <PolicyPage doc={await getPolicy(slug, source)} homeHref={partnerPath(source, "") || "/"} />
      <Invoca source={source} />
    </>
  );
}
