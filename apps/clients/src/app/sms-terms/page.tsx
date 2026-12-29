import { PolicyRoute, policyMetadata } from "@/components/policy/PolicyRoute";

export const generateMetadata = () => policyMetadata("sms-terms");

export default function SmsTerms() {
  return <PolicyRoute slug="sms-terms" />;
}
