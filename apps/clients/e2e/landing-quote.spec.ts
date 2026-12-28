import { expect, test } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:" + (process.env.CLIENTS_TEST_PORT || "3000"),
  channel: process.env.PLAYWRIGHT_CHANNEL,
  contextOptions: { reducedMotion: "reduce" },
});

const campaigns = [
  ["/", 1440, "(888) 397-1005", "main_site", "vantagequotes.com", null],
  ["/top10", 320, "(888) 724-0625", "top10_leads", "vantagemoves.com/top10", "/Top10-New-Logo.svg"],
  ["/tbm", 390, "(888) 316-4387", "tbm_leads", "vantagequotes.com/tbm", "/partnerlogos/tbm_leads.svg"],
  ["/tbm-primes", 820, "(888) 308-3612", "tbm_prime_leads", "vantagequotes.com/tbm-primes", "/partnerlogos/tbm_leads.svg"],
  ["/getmovers", 1080, "(888) 397-1005", "get_movers_leads", "vantagequotes.com/getmovers", "/partnerlogos/getmovers.svg"],
] as const;

for (const [path, width, phone, company, site, logo] of campaigns) {
  test(path + " keeps the campaign through validation, back, submit and confirmation", async ({ page }) => {
    const posts: unknown[] = [];
    await page.route("**/api/quote", route => {
      posts.push(route.request().postDataJSON());
      return route.fulfill({ json: { leadCaptured: true } });
    });
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path + "?ref_no=campaign-check", { waitUntil: "networkidle" });
    const dial = "tel:" + phone.replace(/\D/g, "");
    const mark = page.locator(".partner-slot");
    if (logo) await expect(mark).toHaveAttribute("src", logo);
    else await expect(mark).toHaveCount(0);
    const calls = page.locator('a[href^="tel:"]');
    expect(await calls.count()).toBeGreaterThanOrEqual(9);
    for (const link of await calls.all()) {
      await expect(link).toHaveAttribute("href", dial);
      await expect(link).toContainText(phone);
    }
    await expect(page.locator('script[src*="invocacdn"]')).toHaveCount(0);
    const form = page.locator("#lead-form");
    const submit = form.locator("[type=submit]");
    const back = form.getByRole("button", { name: "Previous" });
    const assertFits = async () => {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      const box = (await page.locator("#quote").boundingBox())!;
      for (const control of await form.locator("input, select, button").all()) {
        const rect = (await control.boundingBox())!;
        expect(rect.x).toBeGreaterThanOrEqual(box.x);
        expect(rect.x + rect.width).toBeLessThanOrEqual(box.x + box.width + 1);
      }
    };
    await submit.click();
    await expect(form.locator('[aria-invalid="true"]')).toHaveCount(2);
    await expect(page.locator("#pickup-zip")).toBeFocused();
    await assertFits();
    await page.locator("#pickup-zip").fill("33401");
    await page.locator("#dest-zip").fill("02108");
    await submit.click();
    await expect(page.locator(".step__legend")).toBeFocused();
    await page.locator("#date").fill("2000-01-01");
    await submit.click();
    await expect(page.getByText("Move date can't be in the past")).toBeVisible();
    await expect(page.getByText("Select a move size")).toBeVisible();
    await assertFits();
    await page.locator("#date").fill("2030-11-01");
    await page.locator("#size").selectOption("Studio");
    await submit.click();
    await expect(submit).toHaveText("Get Quote");
    await submit.click();
    await expect(form.locator('[aria-invalid="true"]')).toHaveCount(4);
    await assertFits();
    await page.locator("#firstName").fill("Test");
    await back.click();
    await expect(page.locator("#size")).toHaveValue("Studio");
    await expect(page.locator("#date")).toHaveValue("2030-11-01");
    await back.click();
    await expect(page.locator("#pickup-zip")).toHaveValue("33401");
    await submit.click();
    await expect(submit).toHaveText("Next");
    await submit.click();
    await expect(page.locator("#firstName")).toHaveValue("Test");
    await page.locator("#lastName").fill("Customer");
    await page.locator("#email").fill("test@example.com");
    await page.locator("#phone").fill("2025550123");
    await submit.click();
    await expect(page).toHaveURL((path === "/" ? "" : path) + "/thank-you");
    expect(posts).toEqual([{
      pickup: "33401", dest: "02108", size: "Studio", date: "2030-11-01",
      name: "Test Customer", email: "test@example.com", phone: "2025550123",
      source_company: company, source_company_site: site, sms_consent: true, ref_no: "campaign-check",
    }]);
    await expect(page.locator("#confirmation-title")).toBeInViewport();
    await expect(page.locator(".quote-confirmation .hero__photo img")).toHaveAttribute("src", "/landing/couple-with-boxes.jpg");
    await expect(page.locator(".confirmation-call a.btn--primary")).toHaveAttribute("href", dial);
    await expect(page.locator(".site-header__call")).toHaveAttribute("href", dial);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.locator(".confirmation-next li")).toHaveCount(3);
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "Get a Quote" })).toHaveAttribute("href", path + "#quote");
  });
}

test("pickup and destination share one lookup and accept keyboard and pointer selection", async ({ page }) => {
  const lookups: string[] = [];
  page.on("request", request => {
    if (request.url().includes("/api/zip-suggestions?")) lookups.push(request.url());
  });
  await page.goto("/top10", { waitUntil: "networkidle" });
  const pickup = page.getByRole("combobox", { name: "Pickup ZIP code" });
  const destination = page.getByRole("combobox", { name: "Destination ZIP code" });
  await page.locator("#lead-form [type=submit]").click();
  await expect(pickup).toHaveAttribute("aria-invalid", "true");
  await pickup.fill("334");
  const options = page.getByRole("option");
  await expect(options).toHaveCount(5);
  await expect(options.first()).toHaveText("33401 West Palm Beach, FL");
  await pickup.fill("3342");
  await expect(options.first()).toContainText("3342");
  await pickup.press("ArrowDown");
  await pickup.press("Enter");
  await expect(pickup).toHaveValue(/^3342\d$/);
  await expect(pickup).toHaveAttribute("aria-invalid", "false");
  await destination.fill("334");
  await options.first().click();
  await expect(destination).toHaveValue("33401");
  await expect(destination).toHaveAttribute("aria-invalid", "false");
  expect(lookups).toHaveLength(1);
  await destination.fill("02108");
  await expect(page.locator("#dest-zip-status")).toHaveText("Boston, MA");
  await page.getByRole("button", { name: "Continue to Move Details", exact: true }).click();
  await expect(page.locator('[aria-current="step"]')).toContainText("Info");
  await expect(page.getByLabel("First Name")).toBeHidden();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByText("Pick a move date")).toBeVisible();
  await page.locator("#date").fill("2030-01-01");
  await page.locator("#size").selectOption("Studio");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.locator('[aria-current="step"]')).toContainText("Estimate");
  await expect(page.getByLabel("First Name")).toBeVisible();
  await page.getByRole("button", { name: "Previous", exact: true }).click();
  await expect(page.locator("#size")).toHaveValue("Studio");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByRole("button", { name: "Get Quote" })).toBeVisible();
  await expect(page.locator("#quote-disclosure a")).toHaveAttribute("href", "/top10/privacy");
  await expect(page.locator("#quote input[type=checkbox]")).toHaveCount(0);
  await page.route("**/api/quote", route => route.fulfill({ json: { leadCaptured: false } }));
  await page.getByLabel("First Name").fill("Test");
  await page.getByLabel("Last Name").fill("Customer");
  await page.getByLabel("Phone").fill("2025550123");
  await page.getByLabel("Email").fill("test@example.com");
  await page.getByRole("button", { name: "Get Quote" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Please try again" })).toBeVisible();
  await expect(page.getByLabel("Email")).toHaveValue("test@example.com");
  await expect(page.getByRole("button", { name: "Get Quote" })).toBeEnabled();
});

test("mobile landing pages show the intro and quote before the features", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const path of ["/top10", "/", "/tbm", "/tbm-primes", "/getmovers"]) {
    await page.goto(path);
    const quote = page.locator("#quote");
    await expect(quote.getByLabel("Pickup ZIP code")).toBeInViewport();
    const intro = (await page.locator(".hero__text").boundingBox())!;
    const form = (await quote.boundingBox())!;
    const features = (await page.locator(".hero__photo").boundingBox())!;
    expect(intro.y + intro.height).toBeLessThan(form.y);
    expect(form.y + form.height).toBeLessThan(features.y);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
});


test("Top10 decodes the first ref_no, keeps it across a return, and sends it once", async ({ page }) => {
  const ref = "Mob_00042+/ab=&%";
  await page.goto("/top10?utm_source=test&ref_no=" + encodeURIComponent(ref) + "&ref_no=ignore#quote");
  await expect.poll(async () => {
    const cookies = await page.context().cookies();
    return cookies.find(cookie => cookie.name === "vantage_top10_ref")?.value;
  }).toBe(encodeURIComponent(ref));
  await page.goto("/top10#quote", { waitUntil: "networkidle" });
  const posts: string[] = [];
  await page.route("**/api/quote", route => {
    posts.push(route.request().postDataJSON().ref_no);
    return route.fulfill({ json: { leadCaptured: true } });
  });
  const submit = page.locator("#lead-form [type=submit]");
  await page.locator("#pickup-zip").fill("10001");
  await page.locator("#dest-zip").fill("33101");
  await submit.click();
  await page.locator("#date").fill("2030-02-20");
  await page.locator("#size").selectOption("2 Bedrooms");
  await submit.click();
  await page.locator("#firstName").fill("Test");
  await page.locator("#lastName").fill("Customer");
  await page.locator("#phone").fill("2025550123");
  await page.locator("#email").fill("test@example.com");
  await submit.click();
  await expect(page).toHaveURL("/top10/thank-you");
  expect(posts).toEqual([ref]);
});
