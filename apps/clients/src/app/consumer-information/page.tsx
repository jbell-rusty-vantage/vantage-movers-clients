import { PolicyRoute, policyMetadata } from "@/components/policy/PolicyRoute";

export const generateMetadata = () => policyMetadata("consumer-information");

export default function ConsumerInformation() {
  return <PolicyRoute slug="consumer-information" />;
}
