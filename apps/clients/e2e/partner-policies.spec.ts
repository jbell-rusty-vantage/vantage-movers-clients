import { expect, test } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:" + (process.env.CLIENTS_TEST_PORT || "3000"),
  channel: process.env.PLAYWRIGHT_CHANNEL,
});

const policies = ["Privacy Policy", "Terms & Conditions", "SMS Privacy Policy", "SMS Terms", "Cancellation Policy", "Consumer Information"];
const cancellationLine = "tel:+19548396936";

for (const [path, phone, logo] of [
  ["/top10", "(888) 724-0625", "/Top10-New-Logo.svg"],
  ["/tbm", "(888) 316-4387", "/partnerlogos/tbm_leads.svg"],
  ["/tbm-primes", "(888) 308-3612", "/partnerlogos/prime_moving_experts.svg"],
] as const) {
  test(path + " policies keep the partner header, number and links", async ({ page }) => {
    const dial = phone.replace(/\D/g, "");
    const landing = page;
    await landing.goto(path);
    for (const name of policies) {
      const opened = landing.waitForEvent("popup");
      await landing.getByRole("contentinfo").getByRole("link", { name, exact: true }).click();
      const page = await opened;
      await expect(landing).toHaveURL(path);
      await expect(page).toHaveURL(new RegExp(path + "/[a-z-]+$"));
      await expect(page.locator(".partner-slot")).toHaveAttribute("src", logo);
      await expect(page.locator(".site-header__call")).toHaveAttribute("href", "tel:" + dial);
      for (const link of await page.locator('a[href^="tel:"]').all()) {
        const href = (await link.getAttribute("href"))!;
        if (name === "Cancellation Policy" && href === cancellationLine) continue;
        expect(href.replace(/\D/g, "")).toMatch(new RegExp("^1?" + dial + "$"));
      }
      // Nothing on the page may lead back out to the unbranded copy or home page.
      const internal = await page.locator('main a[href^="/"], footer a[href^="/"]')
        .evaluateAll(links => links.map(link => link.getAttribute("href")!));
      expect(internal.filter(href => !href.startsWith(path) && !["/your-rights", "/ready-to-move"].includes(href))).toEqual([]);
      if (name === policies.at(-1)) {
        await page.locator(".p-hero__crumb a").click();
        await expect(page).toHaveURL(path);
      }
      await page.close();
    }
  });
}

test("every footer link and policy cross-link opens a new tab", async ({ page }) => {
  for (const root of ["", "/top10", "/tbm", "/tbm-primes"]) {
    for (const slug of ["", "/privacy", "/terms", "/sms-privacy", "/sms-terms", "/cancellation", "/consumer-information"]) {
      await page.goto(root + slug || "/");
      await expect(page.locator(".site-footer__links a")).toHaveCount(slug ? 10 : 9);
      // The breadcrumb, section list, phone and email links stay in place.
      const sameTab = await page.locator('.site-footer__links a, .p-content a:not([href^="tel:"], [href^="mailto:"])')
        .evaluateAll(links => links.filter(link => link.getAttribute("target") !== "_blank").map(link => link.outerHTML));
      expect(sameTab, root + slug).toEqual([]);
    }
  }
});

test("Get a Quote on a policy page opens that partner's form in a new tab", async ({ page }) => {
  await page.goto("/top10/privacy");
  const opened = page.waitForEvent("popup");
  await page.getByRole("contentinfo").getByRole("link", { name: "Get a Quote" }).click();
  const quote = await opened;
  await expect(quote).toHaveURL("/top10#quote");
  await expect(quote.locator("#quote")).toBeInViewport();
  await expect(page).toHaveURL("/top10/privacy");
});

test("the canonical policies stay unbranded and unknown policy paths are not found", async ({ page, request }) => {
  await page.goto("/privacy");
  await expect(page.locator(".partner-slot")).toHaveCount(0);
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Cancellation Policy" })).toHaveAttribute("href", "/cancellation");
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  for (const path of ["/top10/unknown", "/unknown/privacy", "/getmovers", "/getmovers/privacy", "/getmovers/thank-you"]) expect((await request.get(path)).status()).toBe(404);
});

test("consumer information lists carriers with their federal records", async ({ page }) => {
  await page.goto("/top10/consumer-information");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Consumer Information");
  const carriers = page.locator(".p-links a");
  if (await carriers.count()) {
    await expect(carriers.first()).toHaveAttribute("href", /safer\.fmcsa\.dot\.gov.*query_string=\d+/);
  } else {
    await expect(page.locator("#carriers")).toContainText("(888) 724-0625");
  }
});
