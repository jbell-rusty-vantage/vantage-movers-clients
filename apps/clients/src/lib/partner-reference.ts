import { PARTNERS } from "@/content/partners";

const COOKIE_NAME = "vantage_top10_ref";
const encoder = new TextEncoder();

export function normalizeTop10Reference(value: string | null | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed || trimmed.length > 256 || encoder.encode(trimmed).length > 256) return undefined;
  // Unicode control characters and unpaired surrogates are not valid reference data.
  if (/[\p{Cc}\p{Cs}]/u.test(trimmed)) return undefined;
  return trimmed;
}

export function resolvePartnerReference(sourceCompany: string | undefined, queryValue: string | null) {
  if (sourceCompany !== PARTNERS.top10.sourceCompany) return queryValue?.trim() || undefined;

  const current = normalizeTop10Reference(queryValue);
  try {
    if (current) {
      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${COOKIE_NAME}=${encodeURIComponent(current)}; Path=/; SameSite=Lax${secure}`;
    } else {
      const prefix = `${COOKIE_NAME}=`;
      const cookie = document.cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith(prefix));
      if (cookie) return normalizeTop10Reference(decodeURIComponent(cookie.slice(prefix.length)));
    }
  } catch {
    // The browser can deny cookies, or a previously saved cookie can be malformed.
  }
  return current;
}
