import { expect, test, type Page } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:" + (process.env.CLIENTS_TEST_PORT || "3000"),
  channel: process.env.PLAYWRIGHT_CHANNEL,
  contextOptions: { reducedMotion: "reduce" },
});

test.beforeEach(async ({ page }) => {
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 2_000));
  await page.route("**/api/zip-suggestions?**", route => route.fulfill({ json: { suggestions: [] } }));
});

async function visit(page: Page, path: string) {
  await page.goto(path, { waitUntil: "networkidle" });
  // Let React reveal the streamed route before measuring visitor inactivity.
  await page.clock.runFor(1_000);
  await page.evaluate(() => window.dispatchEvent(new Event("input")));
}

test("idle restarts after activity and visibility changes, then shows only once per tab", async ({ page }) => {
  await visit(page, "/top10");
  const dialog = page.getByRole("dialog", { name: "$500 off" });
  await page.clock.fastForward(9_999);
  await expect(dialog).toHaveCount(0);
  await page.evaluate(() => window.dispatchEvent(new Event("input")));
  await page.clock.fastForward(9_999);
  await expect(dialog).toHaveCount(0);

  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.clock.fastForward(60_000);
  await expect(dialog).toHaveCount(0);
  await page.evaluate(() => {
    Reflect.deleteProperty(document, "hidden");
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.clock.fastForward(9_999);
  await expect(dialog).toHaveCount(0);
  await page.clock.fastForward(1);
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Call (888) 724-0625" })).toHaveAttribute("href", "tel:8887240625");

  // A reload while the offer is still open must not show a second automatic offer.
  await page.reload({ waitUntil: "networkidle" });
  await page.clock.fastForward(40_000);
  await expect(dialog).toHaveCount(0);
  const opener = page.getByRole("button", { name: "Save $500 Now" });
  await opener.focus();
  await page.keyboard.press("Enter");
  await expect(dialog.getByRole("button", { name: "Close offer" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});

async function leaveTop(page: Page) {
  await page.mouse.move(180, 120);
  await page.mouse.move(180, 2);
  await page.mouse.move(180, -4);
}

test("the homepage waits for ten quiet seconds after pointer and carousel activity", async ({ page }) => {
  await visit(page, "/");
  const offer = page.getByRole("dialog", { name: "$500 off" });
  await page.clock.fastForward(2_100);
  await leaveTop(page);
  await expect(offer).toHaveCount(0);

  await page.clock.fastForward(9_000);
  await expect(offer).toHaveCount(0);
  await page.locator("#review-row").evaluate(row => row.dispatchEvent(new Event("scroll")));
  await page.clock.fastForward(9_999);
  await expect(offer).toHaveCount(0);
  await page.clock.fastForward(1);
  await expect(offer).toBeVisible();
});

test("arrival, unarmed top-edge events and side exits keep the offer closed", async ({ page }) => {
  await visit(page, "/top10");
  const dialog = page.getByRole("dialog");
  await leaveTop(page);
  await expect(dialog).toHaveCount(0);
  await page.clock.fastForward(2_000);
  // The pointer has already left. Browser chrome can send another boundary event.
  await page.evaluate(() => document.documentElement.dispatchEvent(
    new MouseEvent("mouseleave", { clientX: 180, clientY: 0 }),
  ));
  await expect(dialog).toHaveCount(0);
  await page.mouse.move(120, 60);
  await page.mouse.move(-4, 3);
  await expect(dialog).toHaveCount(0);
  await leaveTop(page);
  await expect(dialog).toBeVisible();
});

test("time spent in an unfocused window does not count toward inactivity", async ({ page }) => {
  await visit(page, "/top10");
  await page.clock.fastForward(8_000);
  await page.evaluate(() => {
    Object.defineProperty(document, "hasFocus", { configurable: true, value: () => false });
    window.dispatchEvent(new Event("blur"));
  });
  await page.clock.fastForward(60_000);
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveCount(0);
  await page.evaluate(() => {
    Reflect.deleteProperty(document, "hasFocus");
    window.dispatchEvent(new Event("focus"));
  });
  await page.clock.fastForward(9_999);
  await expect(dialog).toHaveCount(0);
  await page.clock.fastForward(1);
  await expect(dialog).toBeVisible();
});

test("desktop exit respects focused fields and returning to the quote retains the ZIP", async ({ page }) => {
  await visit(page, "/top10");
  const pickup = page.getByLabel("Pickup ZIP Code", { exact: true });
  await pickup.fill("33426");
  await page.clock.fastForward(12_000);
  await leaveTop(page);
  const dialog = page.getByRole("dialog", { name: "$500 off" });
  await expect(dialog).toHaveCount(0);
  const opener = page.getByRole("button", { name: "Save $500 Now" });
  const outside = page.locator(".site-header__call");
  await outside.focus();
  await leaveTop(page);
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(outside).toBeFocused();
  await page.reload({ waitUntil: "networkidle" });
  await page.clock.runFor(1_000);
  await leaveTop(page);
  await expect(dialog).toHaveCount(0);
  await pickup.fill("33426");
  await opener.focus();
  await page.keyboard.press("Enter");
  await dialog.getByRole("button", { name: "Continue with my online quote" }).focus();
  await page.keyboard.press("Enter");
  await page.clock.runFor(32);
  await expect(page.locator("#quote")).toBeFocused();
  await expect(pickup).toHaveValue("33426");
});

for (const root of ["", "/top10", "/tbm", "/tbm-primes"]) {
  test(`${root || "/"} policy pages never show the offer`, async ({ page }) => {
    for (const slug of ["privacy", "terms", "sms-privacy", "sms-terms", "cancellation", "consumer-information"]) {
      await visit(page, `${root}/${slug}`);
      await page.clock.fastForward(3_000);
      await leaveTop(page);
      await page.clock.fastForward(60_000);
      await expect(page.getByRole("dialog")).toHaveCount(0);
    }
    // The landing page in the same tab still offers it.
    await visit(page, root || "/");
    await page.clock.fastForward(36_000);
    await expect(page.getByRole("dialog", { name: "$500 off" })).toBeVisible();
  });
}

for (const [path, phone] of [
  ["", "8884779232"],
  ["/tbm", "8883164387"],
  ["/tbm-primes", "8883083612"],
  ["/top10", "8887240625"],
]) {
  test(`${path || "/"} suppresses automatic offers during submission and shows $500 off on the completed quote`, async ({ page }) => {
    let releaseResponse!: () => void;
    const pending = new Promise<void>(resolve => { releaseResponse = resolve; });
    await page.route("**/api/quote", async route => {
      expect(route.request().postDataJSON().sms_consent).toBe(true);
      await pending;
      await route.fulfill({ json: { miles: 100, leadCaptured: true } });
    });
    await visit(page, path || "/");
    await page.locator("#pickup-zip").fill("33426");
    await page.locator("#dest-zip").fill("10001");
    await page.locator("#quote [type=submit]").press("Enter");
    const day = page.locator("#date");
    await day.focus();
    const offer = page.getByRole("dialog", { name: "$500 off" });
    await page.clock.fastForward(11_000);
    await expect(offer).toHaveCount(0);
    await day.fill("2030-11-01");
    await page.locator("#size").selectOption({ index: 1 });
    await page.getByRole("button", { name: "Next", exact: true }).press("Enter");
    await page.locator("#firstName").fill("Test");
    await page.locator("#lastName").fill("Customer");
    await page.locator("#phone").fill("2025550123");
    await page.locator("#email").fill("offer-test@example.com");
    await page.locator("#quote [type=submit]").press("Enter");
    await expect(page.locator("#quote [type=submit]")).toBeDisabled();
    await page.locator(".site-header__call").focus();
    await page.clock.fastForward(11_000);
    await expect(offer).toHaveCount(0);
    releaseResponse();
    await page.clock.resume();
    await expect(page).toHaveURL(`${path}/thank-you`);
    await expect(page.getByRole("heading", {
      name: "To speak with a dedicated coordinator now and receive $500 off your move:",
      exact: true,
    })).toBeVisible();
    const stepThree = page.locator(".confirmation-next li").nth(2);
    await expect(stepThree.locator("h3")).toHaveText("Reserve Your Move");
    await expect(stepThree.locator("p")).toHaveText(
      "Review your quote, choose your pickup window, and get your move on the schedule.",
    );
    await expect(page.getByRole("link", { name: "How we protect your information" })).toHaveAttribute("href", `${path}/privacy`);
    await expect(page.locator(".confirmation-call a")).toHaveAttribute("href", `tel:${phone}`);
    await page.clock.fastForward(40_000);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
}

test.describe("touch", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  test("tapping the homepage starts a fresh inactivity countdown", async ({ page }) => {
    await visit(page, "/");
    const offer = page.getByRole("dialog", { name: "$500 off" });
    await page.clock.fastForward(9_000);
    await page.locator(".hero__text").tap();
    await page.clock.fastForward(9_999);
    await expect(offer).toHaveCount(0);
    await page.clock.fastForward(1);
    await expect(offer).toBeVisible();
  });

  test("opens on idle and ignores synthetic mouse exit", async ({ page }) => {
    await visit(page, "/top10");
    await page.evaluate(() => {
      document.documentElement.dispatchEvent(new MouseEvent("mouseout", { bubbles: true, clientY: 0 }));
    });
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.clock.fastForward(10_000);
    await expect(page.getByRole("dialog", { name: "$500 off" })).toBeVisible();
  });
});
