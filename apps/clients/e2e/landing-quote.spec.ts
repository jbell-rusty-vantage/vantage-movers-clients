import { expect, test } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:3000",
  channel: process.env.PLAYWRIGHT_CHANNEL,
  contextOptions: { reducedMotion: "reduce" },
});

for (const width of [320, 390, 1280]) {
  test(`quote fields stay centered on Location and Details and fit on the final step at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#quote", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await expect(page.locator("#quote").getByRole("heading", { name: "INSTANT QUOTE", exact: true })).toBeVisible();
    const subtitle = page.locator(".qf__head p");
    await expect(subtitle).toHaveText("Receive your free moving quote");
    expect(await subtitle.evaluate(el => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getClientRects().length;
    })).toBe(1);
    const forward = page.locator("#quote button[type=submit]");
    const back = page.getByRole("button", { name: "Previous step" });
    const checkFieldSpacing = async () => {
      const gaps = await page.locator("#quote form").evaluate(form => {
        const pane = form.querySelector(".qf__pane")!.getBoundingClientRect();
        const progress = form.querySelector(".qf__steps")!.getBoundingClientRect();
        const actions = form.querySelector(".qf__foot")!.getBoundingClientRect();
        return [pane.top - progress.bottom, actions.top - pane.bottom];
      });
      expect(Math.min(...gaps)).toBeGreaterThan(12);
      expect(Math.abs(gaps[0] - gaps[1])).toBeLessThan(10);
    };
    const geometry = () => forward.evaluate(button => {
      const form = button.closest("form")!;
      const back = form.querySelector(".qf__back")?.getBoundingClientRect();
      const rect = button.getBoundingClientRect();
      return {
        top: Math.round(rect.top - form.getBoundingClientRect().top),
        rowOffset: back ? Math.round(rect.top - back.top) : null,
        left: Math.round(rect.left),
        width: Math.round(rect.width),
      };
    });
    await expect(back).toHaveCount(0);
    const initial = await geometry();
    await checkFieldSpacing();
    expect(initial.width).toBe(Math.round((await page.locator(".qf__foot").boundingBox())!.width));
    await page.getByLabel("Pickup ZIP code").fill("33401");
    await page.getByLabel("Destination ZIP code").fill("02108");
    await forward.click();
    await expect(page.locator('[aria-current="step"]')).toContainText("Details");
    const date = (await page.getByRole("button", { name: "Select move date" }).boundingBox())!;
    const size = (await page.locator("#size").boundingBox())!;
    expect(size.x).toBeCloseTo(date.x, 0);
    expect(size.y).toBeGreaterThan(date.y + date.height);
    const details = await geometry();
    await checkFieldSpacing();
    expect(details.top).toBe(initial.top);
    expect(details.rowOffset).toBe(0);
    await page.getByRole("button", { name: "Select move date" }).click();
    await page.locator(".vdp__day-btn:enabled").first().click();
    await page.locator("#size").selectOption("Studio");
    await forward.click();
    await expect(forward).toHaveText("Get Free Quote");
    const body = page.locator("#quote .qf__body");
    expect(await body.evaluate(el => el.scrollHeight - el.clientHeight)).toBe(0);
    if (width > 800) {
      const trust = (await page.locator(".arrival__trust").boundingBox())!;
      const quote = (await page.locator("#quote").boundingBox())!;
      const intro = (await page.locator(".arrival__intro").boundingBox())!;
      const gap = trust.y - intro.y - intro.height;
      expect(intro.x + intro.width).toBeLessThan(quote.x);
      expect(gap).toBeGreaterThan(0);
      expect(gap).toBeLessThanOrEqual(60);
      expect(Math.abs(trust.y + trust.height - quote.y - quote.height)).toBeLessThan(1);
    }
    await back.click();
    await expect(page.locator("#size")).toHaveValue("Studio");
    expect(await geometry()).toEqual(details);
    await back.click();
    await expect(page.getByLabel("Pickup ZIP code")).toHaveValue("33401");
    await expect(back).toHaveCount(0);
    expect(await geometry()).toEqual(initial);
  });
}

for (const [path, width] of [
  ["/top10", 320], ["/tbm", 390], ["/tbm-primes", 820], ["/getmovers", 1280], ["/", 1440],
] as const) {
  test(`form and hero stay in place through every step on ${path} at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${path}#quote`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const form = page.locator("#quote form");
    const submit = form.locator("button[type=submit]");
    const bounds = () => page.locator(".arrival, .arrival__intro, #quote form").evaluateAll(elements =>
      elements.map(el => {
        const rect = el.getBoundingClientRect();
        return [rect.left + scrollX, rect.top + scrollY, rect.width, rect.height].map(Math.round);
      }),
    );
    const initial = await bounds();
    await submit.click();
    await expect(form.locator(".has-error")).toHaveCount(2);
    expect(await bounds()).toEqual(initial);
    await page.getByLabel("Pickup ZIP code").fill("33401");
    await page.getByLabel("Destination ZIP code").fill("02108");
    await submit.click();
    await page.getByRole("button", { name: "Select move date" }).click();
    expect(await bounds()).toEqual(initial);
    await page.locator(".vdp__day-btn:enabled").first().click();
    await page.locator("#size").selectOption("Studio");
    await submit.click();
    await expect(submit).toHaveText("Get Free Quote");
    expect(await bounds()).toEqual(initial);
    await submit.click();
    await expect(form.locator(".has-error")).toHaveCount(3);
    expect(await bounds()).toEqual(initial);
    await page.getByRole("button", { name: "Previous step" }).click();
    await expect(page.locator("#size")).toHaveValue("Studio");
    expect(await bounds()).toEqual(initial);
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
  await pickup.fill("334");
  const options = page.getByRole("option");
  await expect(options).toHaveCount(5);
  await expect(options.first()).toHaveText("33401 West Palm Beach, FL");
  await pickup.fill("3342");
  await expect(options.first()).toContainText("3342");
  await pickup.press("ArrowDown");
  await pickup.press("Enter");
  await expect(pickup).toHaveValue(/^3342\d$/);
  await destination.fill("334");
  await options.first().click();
  await expect(destination).toHaveValue("33401");
  expect(lookups).toHaveLength(1);
  await destination.fill("02108");
  await expect(page.locator("#dest-zip-status")).toHaveText("Boston, MA");
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.locator('[aria-current="step"]')).toContainText("Details");
  await expect(page.getByLabel("Full name")).toBeHidden();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByText("Pick a move date")).toBeVisible();
  await page.getByRole("button", { name: "Select move date" }).click();
  await page.locator(".vdp__day-btn:enabled").first().click();
  await page.locator("#size").selectOption("Studio");
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.locator('[aria-current="step"]')).toContainText("Quote");
  await expect(page.getByLabel("Full name")).toBeVisible();
  await page.getByRole("button", { name: "Previous step", exact: true }).click();
  await expect(page.locator("#size")).toHaveValue("Studio");
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByRole("button", { name: "Get Free Quote" })).toBeVisible();
  await expect(page.locator("#quote-disclosure a")).toHaveAttribute("href", "/privacy");
  await expect(page.locator("#quote input[type=checkbox]")).toHaveCount(0);
  await page.route("**/api/quote", route => route.fulfill({ json: { leadCaptured: false } }));
  await page.getByLabel("Full name").fill("Test Customer");
  await page.getByLabel("Phone number").fill("2025550123");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByRole("button", { name: "Get Free Quote" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Please try again" })).toBeVisible();
  await expect(page.getByLabel("Email address")).toHaveValue("test@example.com");
  await expect(page.getByRole("button", { name: "Get Free Quote" })).toBeEnabled();
});

test("mobile landing pages show the intro and quote before the features", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const path of ["/top10", "/", "/tbm", "/tbm-primes", "/getmovers"]) {
    await page.goto(path);
    const quote = page.locator("#quote");
    await expect(quote.getByLabel("Pickup ZIP code")).toBeInViewport();
    const intro = (await page.locator(".arrival__intro").boundingBox())!;
    const form = (await quote.boundingBox())!;
    const features = (await page.locator(".arrival__trust").boundingBox())!;
    expect(intro.y + intro.height).toBeLessThan(form.y);
    expect(form.y + form.height).toBeLessThan(features.y);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
});

test("the header and form show the configured phone at mobile width", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const [path, number] of [
    ["/", "(888) 397-1005"],
    ["/top10", "(888) 397-1005"],
    ["/tbm", "(888) 477-9232"],
  ]) {
    await page.goto(path);
    const header = page.locator(".header .phone");
    const form = page.locator(".qf__phone");
    for (const phone of [header, form]) {
      await expect(phone).toContainText(number);
      await expect(phone).toHaveAttribute("href", "tel:" + number.replace(/\D/g, ""));
      const iconColor = path === "/top10" && phone === header ? "rgb(6, 43, 85)" : "rgb(244, 180, 0)";
      await expect(phone.locator("svg")).toHaveCSS("color", iconColor);
    }
    const bounds = await header.boundingBox();
    expect(bounds).toBeTruthy();
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(320);
    const confirmationPath = path === "/" ? "/thank-you" : path + "/thank-you";
    await page.goto(confirmationPath);
    await expect(page.locator(".confirmation-call a")).toHaveAttribute("href", "tel:" + number.replace(/\D/g, ""));
    await expect(page.locator(".confirmation-next li")).toHaveCount(3);
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "Get a Quote" })).toHaveAttribute("href", path + "#quote");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
});
