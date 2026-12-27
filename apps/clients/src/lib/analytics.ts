"use client";

import { track } from "@vercel/analytics";
import { isLandingPath, resolvePartner, type PartnerConfig } from "@/content/partners";

const QA_KEY = "vantage_analytics_qa";

// Tab-scoped opt-out for internal checks. It never changes intake or Invoca.
function isQA() {
  const flag = new URLSearchParams(window.location.search).get("qa");
  try {
    if (flag === "1") window.sessionStorage.setItem(QA_KEY, "1");
    if (flag === "0") window.sessionStorage.removeItem(QA_KEY);
    return window.sessionStorage.getItem(QA_KEY) === "1";
  } catch {
    return flag === "1";
  }
}

// Leave the actual URL untouched for partner attribution. Only the measurement
// copy loses its query string and fragment, including any raw ref_no.
export function filterMeasurement<T extends { url: string }>(event: T): T | null {
  if (isQA()) return null;
  return { ...event, url: event.url.split(/[?#]/, 1)[0] };
}

type QuoteEvent =
  | { name: "form_started" | "form_submit_attempted" | "form_submit_success" | "form_submit_failed" }
  | { name: "form_step_viewed"; step_name: "move_details" | "contact_info" }
  | { name: "form_validation_error"; field_name: string; error_type: "required" | "invalid" }
  | { name: "zip_not_recognized"; field_name: "pickup" | "dest" };

function send(name: string, properties: Record<string, string>) {
  try {
    if (!isQA()) track(name, properties);
  } catch {
    // Tracking failures must never interrupt a quote, retry it or block a call.
  }
}

export function trackQuote(source: PartnerConfig, event: QuoteEvent) {
  const landing = "/" + source.slug;
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  if (path !== landing) return;
  const { name, ...properties } = event;
  send(name, { ...properties, source_company: source.sourceCompany, landing_path: landing });
}

export function trackPhoneClick(location: string) {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const landing = path.replace(/\/thank-you$/, "") || "/";
  if (!isLandingPath(landing)) return;
  send("phone_clicked", {
    link_location: location,
    source_company: resolvePartner(landing).sourceCompany,
    landing_path: landing,
    page_type: path === landing ? "landing" : "confirmation",
  });
}
