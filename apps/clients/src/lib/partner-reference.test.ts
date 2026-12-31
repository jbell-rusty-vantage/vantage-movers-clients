import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isLandingPath } from "@/content/partners";
import { normalizeReference, resolvePartnerReference } from "./partner-reference";

describe("partner reference attribution", () => {
  let storedCookie: string;
  let lastWrite: string;
  beforeEach(() => {
    storedCookie = lastWrite = "";
    vi.stubGlobal("window", { location: { protocol: "https:" } });
    vi.stubGlobal("document", {
      get cookie() { return storedCookie; },
      set cookie(value: string) {
        lastWrite = value;
        storedCookie = value.split(";")[0];
      },
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("remembers the first ref_no verbatim for the host and browser session", () => {
    const ref = "0001-a.%/X=+;ü";
    const query = new URLSearchParams([["ref_no", " " + ref + " "], ["ref_no", "ignore"]]);
    expect(resolvePartnerReference("top10_leads", query.get("ref_no"))).toBe(ref);
    expect(lastWrite).toBe("vantage_top10_ref=" + encodeURIComponent(ref) + "; Path=/; SameSite=Lax; Secure");
    expect(resolvePartnerReference("top10_leads", null)).toBe(ref);
    expect(resolvePartnerReference("top10_leads", "001-NEW")).toBe("001-NEW");
    expect(resolvePartnerReference("top10_leads", " ")).toBe("001-NEW");
    expect(resolvePartnerReference("top10_leads", "a".repeat(257))).toBe("001-NEW");
  });

  it("uses the secure attribute only on HTTPS", () => {
    vi.stubGlobal("window", { location: { protocol: "http:" } });
    resolvePartnerReference("top10_leads", "LOCAL");
    expect(lastWrite).toBe("vantage_top10_ref=LOCAL; Path=/; SameSite=Lax");
  });

  it.each([
    ["top10_leads", "vantage_top10_ref"],
    ["tbm_leads", "vantage_tbm_ref"],
    ["tbm_prime_leads", "vantage_tbm_primes_ref"],
  ])("%s saves to and reads from only its own cookie", (source, cookie) => {
    resolvePartnerReference(source, " 000B ");
    expect(lastWrite).toBe(cookie + "=000B; Path=/; SameSite=Lax; Secure");
    for (const other of ["top10_leads", "tbm_leads", "tbm_prime_leads", "main_site"]) {
      expect(resolvePartnerReference(other, null)).toBe(other === source ? "000B" : undefined);
    }
  });

  it("passes the main site's current reference through without saving it", () => {
    expect(resolvePartnerReference("main_site", " 000C ")).toBe("000C");
    expect(lastWrite).toBe("");
  });

  it("ignores absent, unrelated and malformed cookies", () => {
    expect(resolvePartnerReference("top10_leads", null)).toBeUndefined();
    storedCookie = "other_vantage_top10_ref=unrelated; vantage_top10_ref=%E0%A4";
    expect(resolvePartnerReference("top10_leads", null)).toBeUndefined();
    storedCookie = "other=123; vantage_top10_ref=00ABC%2B; after=123";
    expect(resolvePartnerReference("top10_leads", null)).toBe("00ABC+");
  });

  it("can submit with or without a URL reference when storage is denied", () => {
    vi.stubGlobal("document", {
      get cookie(): string { throw new Error("Cookies disabled"); },
      set cookie(_value: string) { throw new Error("Cookies disabled"); },
    });
    expect(resolvePartnerReference("top10_leads", "00A")).toBe("00A");
    expect(resolvePartnerReference("top10_leads", null)).toBeUndefined();
  });

  it("counts UTF-8 bytes, accepting up to 256 and excluding controls", () => {
    expect(normalizeReference("😀".repeat(64))).toBe("😀".repeat(64));
    for (const invalid of ["😀".repeat(64) + "x", "", " ", "A\nB", "A\u0000B", "A\u007f", "A\u009f", "\ud800"]) {
      expect(normalizeReference(invalid)).toBeUndefined();
    }
  });
});

it("treats Vercel's internal /index name for the root as the landing page", () => {
  expect(["/", "/index", "/top10", "/privacy", "/top10/privacy"].map(isLandingPath)).toEqual([true, true, true, false, false]);
});
