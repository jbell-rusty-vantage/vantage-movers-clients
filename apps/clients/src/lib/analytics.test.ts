import { afterEach, describe, expect, it, vi } from "vitest";
import { track } from "@vercel/analytics";
import { initializeBounceTracking, trackEvent } from "./analytics";

vi.mock("@vercel/analytics", () => ({ track: vi.fn() }));

describe("quote completion with unavailable browser storage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  const denied = () => { throw new Error("Storage denied"); };
  it.each([
    { mode: "getter", descriptor: { get: denied } },
    { mode: "methods", descriptor: { value: { getItem: denied, setItem: denied } } },
    { mode: "quota", descriptor: { value: { getItem: () => null, setItem: denied } } },
  ])("keeps the form usable when the storage $mode fails", ({ descriptor }) => {
    vi.stubGlobal("window", Object.defineProperty({}, "sessionStorage", descriptor));
    const cleanup = initializeBounceTracking();
    trackEvent("form_submit_success", { form_name: "moving_quote" });
    expect(track).toHaveBeenCalledWith("form_submit_success", { form_name: "moving_quote" });
    cleanup();
  });
});
