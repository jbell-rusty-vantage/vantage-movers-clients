import { PolicyRoute, policyMetadata } from "@/components/policy/PolicyRoute";

export const generateMetadata = () => policyMetadata("sms-privacy");

export default function SmsPrivacy() {
  return <PolicyRoute slug="sms-privacy" />;
}
