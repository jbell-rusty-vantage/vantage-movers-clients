import { PolicyRoute, policyMetadata } from "@/components/policy/PolicyRoute";

export const generateMetadata = () => policyMetadata("privacy");

export default function Privacy() {
  return <PolicyRoute slug="privacy" />;
}
