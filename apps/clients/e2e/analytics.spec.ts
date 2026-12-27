import { expect, test } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:" + (process.env.CLIENTS_TEST_PORT || "3000"),
  channel: process.env.PLAYWRIGHT_CHANNEL,
  contextOptions: { reducedMotion: "reduce" },
});

test("only meaningful input starts the partner funnel and revisiting steps does not inflate it", async ({ page }) => {
  await page.route("**/_vercel/**", route => route.abort());
  await page.route("**/api/quote", route => route.fulfill({ json: { leadCaptured: true } }));
  await page.route("**/api/zip-suggestions?**", route => route.fulfill({ json: { suggestions: [] } }));
  await page.addInitScript(() => {
    window.va = (kind, data) => {
      if (kind === "event") {
        const events = JSON.parse(sessionStorage.getItem("events") || "[]");
        sessionStorage.setItem("events", JSON.stringify([...events, data]));
      }
    };
  });
  const events = () => page.evaluate(() => JSON.parse(sessionStorage.getItem("events") || "[]"));
  await page.goto("/top10?ref_no=private-ref", { waitUntil: "networkidle" });
  await page.locator("#pickup-zip").focus();
  expect(await events()).toEqual([]);
  await page.fill("#pickup-zip", "10001");
  await expect(page.locator("#pickup-zip-status")).toContainText("verify");
  await page.fill("#dest-zip", "33101");
  const next = page.locator("#lead-form [type=submit]");
  await next.click();
  await page.fill("#date", "2030-02-20");
  await page.selectOption("#size", "2 Bedrooms");
  await next.click();
  await page.getByRole("button", { name: "Previous", exact: true }).click();
  await next.click();
  await page.fill("#firstName", "Sample");
  await page.fill("#lastName", "Customer");
  await page.fill("#phone", "2025550123");
  await page.fill("#email", "qa@example.com");
  await next.click();
  await expect(page).toHaveURL("/top10/thank-you");
  const data: { name: string; data: Record<string, string> }[] = await events();
  expect(data.filter(e => e.name !== "zip_not_recognized").map(e => e.name)).toEqual([
    "form_started", "form_step_viewed", "form_step_viewed", "form_submit_attempted", "form_submit_success",
  ]);
  expect(data.filter(e => e.name === "form_step_viewed").map(e => e.data.step_name))
    .toEqual(["move_details", "contact_info"]);
  expect(data.every(e => e.data.source_company === "top10_leads" && e.data.landing_path === "/top10")).toBe(true);
  expect(JSON.stringify(data)).not.toMatch(/private-ref|10001|33101|2025550123|Customer|Sample|qa@example|session_id/);
  await page.goto("/privacy", { waitUntil: "networkidle" });
  expect(await events()).toEqual(data);
  await page.goto("/tbm?qa=1", { waitUntil: "networkidle" });
  await page.fill("#pickup-zip", "33401");
  expect(await events()).toEqual(data);
});
