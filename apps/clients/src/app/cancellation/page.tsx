import { PolicyRoute, policyMetadata } from "@/components/policy/PolicyRoute";

export const generateMetadata = () => policyMetadata("cancellation");

export default function Cancellation() {
  return <PolicyRoute slug="cancellation" />;
}
