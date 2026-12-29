import { PARTNERS } from "@/content/partners";

const encoder = new TextEncoder();

export function normalizeReference(value: string | null | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed || trimmed.length > 256 || encoder.encode(trimmed).length > 256) return undefined;
  // Unicode control characters and unpaired surrogates are not valid reference data.
  if (/[\p{Cc}\p{Cs}]/u.test(trimmed)) return undefined;
  return trimmed;
}

/**
 * Remembers a partner's ref_no for the browser session, so a visitor who returns to a
 * clean URL keeps it. Two partners can issue the same number, so each has its own
 * cookie and a reference is only ever sent with the partner it arrived for.
 */
export function resolvePartnerReference(sourceCompany: string, queryValue: string | null) {
  const current = normalizeReference(queryValue);
  const partner = Object.values(PARTNERS).find((entry) => entry.sourceCompany === sourceCompany);
  if (!partner) return current;

  const cookieName = `vantage_${partner.slug.replaceAll("-", "_")}_ref`;
  try {
    if (current) {
      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${cookieName}=${encodeURIComponent(current)}; Path=/; SameSite=Lax${secure}`;
    } else {
      const prefix = `${cookieName}=`;
      const cookie = document.cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith(prefix));
      if (cookie) return normalizeReference(decodeURIComponent(cookie.slice(prefix.length)));
    }
  } catch {
    // The browser can deny cookies, or a previously saved cookie can be malformed.
  }
  return current;
}
