import { site } from "@/content/site";

export function LicenseBar() {
  return (
    <div className="broker-bar">
      <p className="wrap">
        <span>{site.license.label}</span>
        <span>US{site.license.dot}</span>
        <span>{site.license.mc}</span>
      </p>
    </div>
  );
}
