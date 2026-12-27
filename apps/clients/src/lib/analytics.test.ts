import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { track } from "@vercel/analytics";
import { PARTNERS } from "@/content/partners";
import { filterMeasurement, trackPhoneClick, trackQuote } from "./analytics";

vi.mock("@vercel/analytics", () => ({ track: vi.fn() }));

beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {
    location: { pathname: "/top10", search: "?ref_no=private" },
    sessionStorage: {
      setItem: (key: string, value: string) => storage.set(key, value),
      getItem: (key: string) => storage.get(key),
      removeItem: (key: string) => storage.delete(key),
    },
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it("attributes a form only to the matching landing page, without its URL parameters", () => {
  trackQuote(PARTNERS.tbm, { name: "form_started" });
  trackQuote(PARTNERS.top10, { name: "zip_not_recognized", field_name: "pickup" });
  window.location.pathname = "/privacy";
  trackQuote(PARTNERS.top10, { name: "form_submit_success" });
  trackPhoneClick("footer");
  expect(track).toHaveBeenCalledOnce();
  expect(track).toHaveBeenCalledWith("zip_not_recognized", {
    landing_path: "/top10", source_company: "top10_leads", field_name: "pickup",
  });
});

it("separates post-submit calls from landing-page calls", () => {
  window.location.pathname = "/tbm-primes/thank-you";
  trackPhoneClick("quote_result");
  expect(track).toHaveBeenCalledWith("phone_clicked", {
    landing_path: "/tbm-primes", source_company: "tbm_prime_leads",
    link_location: "quote_result", page_type: "confirmation",
  });
});

it("strips the query and fragment only on the measurement copy", () => {
  const measurement = { type: "pageview", url: "https://vantagemoves.com/top10?ref_no=private#quote" };
  expect(filterMeasurement(measurement)?.url).toBe("https://vantagemoves.com/top10");
  expect(measurement.url).toContain("ref_no=private");
});

it("suppresses internal pageviews and conversions across navigation until QA is switched off", () => {
  window.location.search = "?qa=1";
  expect(filterMeasurement({ url: "/top10" })).toBeNull();
  window.location.search = "";
  trackQuote(PARTNERS.top10, { name: "form_started" });
  trackPhoneClick("header");
  expect(track).not.toHaveBeenCalled();
  window.location.search = "?qa=0";
  trackPhoneClick("header");
  expect(track).toHaveBeenCalledOnce();
});

it("keeps forms usable if the browser denies storage or tracking fails", () => {
  Object.defineProperty(window, "sessionStorage", { get() { throw new Error("storage unavailable"); } });
  vi.mocked(track).mockImplementationOnce(() => { throw new Error("tracking unavailable"); });
  expect(() => trackQuote(PARTNERS.top10, { name: "form_submit_success" })).not.toThrow();
  expect(track).toHaveBeenCalledOnce();
  window.location.search = "?qa=1";
  expect(filterMeasurement({ url: "/top10" })).toBeNull();
});
