import { notFound } from "next/navigation";
import { POLICY_SLUGS, PolicyRoute, policyMetadata, type PolicySlug } from "@/components/policy/PolicyRoute";
import { PARTNERS, PARTNER_SLUGS } from "@/content/partners";

type Props = { params: Promise<{ partner: string; policy: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PARTNER_SLUGS.flatMap((partner) => POLICY_SLUGS.map((policy) => ({ partner, policy })));
}

async function resolve(params: Props["params"]) {
  const { partner, policy } = await params;
  if (!Object.hasOwn(PARTNERS, partner) || !POLICY_SLUGS.includes(policy as PolicySlug)) notFound();
  return { source: PARTNERS[partner], slug: policy as PolicySlug };
}

export async function generateMetadata({ params }: Props) {
  const { slug, source } = await resolve(params);
  return policyMetadata(slug, source);
}

export default async function PartnerPolicyPage({ params }: Props) {
  return <PolicyRoute {...await resolve(params)} />;
}
