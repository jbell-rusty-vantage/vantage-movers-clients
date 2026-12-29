import { llmsResponse } from "@/content/llms";
import { PARTNER_SLUGS } from "@/content/partners";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return PARTNER_SLUGS.map((partner) => ({ partner }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ partner: string }> }) {
  return llmsResponse((await params).partner);
}
