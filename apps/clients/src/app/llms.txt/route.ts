import { llmsResponse } from "@/content/llms";

export const dynamic = "force-static";

export function GET() {
  return llmsResponse();
}
