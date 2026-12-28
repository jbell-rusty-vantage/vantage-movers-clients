import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MAIN_SITE, PARTNERS } from "@/content/partners";

const { createFormLead } = vi.hoisted(() => ({ createFormLead: vi.fn() }));
vi.mock("@vantage/api-client", () => ({ createFormLead }));

describe("partner source attribution", () => {
  beforeEach(() => createFormLead.mockReset().mockResolvedValue({ ok: true, status: 201 }));
  it.each([
    ...[MAIN_SITE, ...Object.values(PARTNERS)].map((partner) => ({
      host: "vantagequotes.com", partner, expectedSite: partner.sourceCompanySite,
    })),
    { host: "vantagemoves.com", partner: PARTNERS.top10, expectedSite: "vantagemoves.com/top10" },
    { host: "vantagemoves.com", partner: PARTNERS.getmovers, expectedSite: PARTNERS.getmovers.sourceCompanySite },
  ])("records $partner.sourceCompany from $host", async ({ host, partner, expectedSite }) => {
    const { POST } = await import("./route");
    const response = await POST(new Request(`https://${host}/api/quote`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        pickup: "10001", dest: "94105", date: "2027-01-15", size: "Studio",
        name: "Synthetic Test", phone: "2025550100", email: "test@example.com",
        smsConsent: false, source_company: partner.sourceCompany,
        source_company_site: partner.sourceCompanySite, ref_no: "partner-test",
      }),
    }));
    expect(response.status).toBe(200);
    expect(createFormLead).toHaveBeenCalledOnce();
    expect(createFormLead.mock.calls[0][0]).toMatchObject({
      source_company: partner.sourceCompany, source_company_site: expectedSite, ref_no: "partner-test",
    });
    // The shared client falls back to FORM_LEAD_ROUTE when no route is given.
    expect(createFormLead.mock.calls[0][0].post_to_granot).toBe(true);
    expect(createFormLead.mock.calls[0][1]).toBe("api/v1/form-leads");
  });

  it.each([MAIN_SITE, ...Object.values(PARTNERS)])("reports a failed capture for $sourceCompany", async (partner) => {
    const { POST } = await import("./route");
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    createFormLead.mockResolvedValueOnce({ ok: false, status: 400, error: "Source attribution was not found." });
    const response = await POST(new Request("https://vantagemoves.com/api/quote", {
      method: "POST",
      body: JSON.stringify({
        pickup: "10001", dest: "94105", date: "2099-01-15", size: "Studio",
        name: "Synthetic Test", phone: "2025550100", email: "test@example.com",
        source_company: partner.sourceCompany, source_company_site: partner.sourceCompanySite,
      }),
    }));
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ leadCaptured: false });
  });

  it("omits a missing Top 10 reference and reports an unsuccessful capture", async () => {
    const { POST } = await import("./route");
    createFormLead.mockResolvedValueOnce({ ok: false, status: 503 });
    const response = await POST(new Request("https://vantagemoves.com/api/quote", {
      method: "POST",
      body: JSON.stringify({
        pickup: "10001", dest: "94105", date: "2027-01-15", size: "Studio",
        name: "Synthetic Test", phone: "2025550100", email: "test@example.com",
        smsConsent: false, source_company: "top10_leads",
      }),
    }));
    expect(createFormLead.mock.calls[0][0]).not.toHaveProperty("ref_no");
    expect(response.ok).toBe(false);
    expect(await response.json()).toEqual({ leadCaptured: false });
  });

  it.each([
    { reference: undefined, smsConsent: false },
    { reference: "   ", smsConsent: true },
    { reference: "😀".repeat(65), smsConsent: false },
    { reference: "ABC\u0001DEF", smsConsent: true },
    { reference: null, smsConsent: true },
  ])("captures once with an unusable optional reference and consent $smsConsent", async ({ reference, smsConsent }) => {
    const { POST } = await import("./route");
    const response = await POST(new Request("https://vantagemoves.com/api/quote", {
      method: "POST",
      body: JSON.stringify({
        pickup: "10001", dest: "94105", date: "2099-01-15", size: "Studio",
        name: "Synthetic Test", phone: "2025550100", email: "test@example.com",
        sms_consent: smsConsent, source_company: "top10_leads", ref_no: reference,
      }),
    }));
    expect(response.status).toBe(200);
    expect((await response.json()).leadCaptured).toBe(true);
    expect(createFormLead).toHaveBeenCalledOnce();
    expect(createFormLead).toHaveBeenCalledWith(expect.objectContaining({
      source_company: "top10_leads", source_company_site: "vantagemoves.com/top10",
      post_to_granot: true, sms_consent: smsConsent,
    }), "api/v1/form-leads");
    expect(createFormLead.mock.calls[0][0]).not.toHaveProperty("ref_no");
  });
});

describe("move date", () => {
  beforeEach(() => createFormLead.mockReset().mockResolvedValue({ ok: true, status: 201 }));
  afterEach(() => vi.useRealTimers());

  // 9:30 PM on June 10 in New York, 3:30 PM in Honolulu, already June 11 in UTC.
  it.each([
    { date: "2027-06-10", status: 200 },
    { date: "2027-06-11", status: 200 },
    { date: "2027-06-09", status: 400 },
    { date: "June 12, 2027", status: 400 },
  ])("answers $status for $date during a U.S. evening", async ({ date, status }) => {
    vi.useFakeTimers({ now: new Date("2027-06-11T01:30:00Z"), toFake: ["Date"] });
    const { POST } = await import("./route");
    const response = await POST(new Request("https://vantagemoves.com/api/quote", {
      method: "POST",
      body: JSON.stringify({
        pickup: "10001", dest: "94105", date, size: "Studio", name: "Synthetic Test",
        phone: "2025550100", email: "test@example.com", source_company: "tbm_leads",
      }),
    }));
    expect(response.status).toBe(status);
    expect(createFormLead).toHaveBeenCalledTimes(status === 200 ? 1 : 0);
  });
});
