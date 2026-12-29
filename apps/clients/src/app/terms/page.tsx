import { PolicyRoute, policyMetadata } from "@/components/policy/PolicyRoute";

export const generateMetadata = () => policyMetadata("terms");

export default function Terms() {
  return <PolicyRoute slug="terms" />;
}
