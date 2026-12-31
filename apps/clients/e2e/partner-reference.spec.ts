import { expect, test, type Page } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:" + (process.env.CLIENTS_TEST_PORT || "3000"),
  channel: process.env.PLAYWRIGHT_CHANNEL,
});

async function submitQuote(page: Page, path: string) {
  const posts: Record<string, unknown>[] = [];
  await page.unrouteAll();
  await page.route("**/api/quote", route => {
    posts.push(route.request().postDataJSON());
    return route.fulfill({ json: { leadCaptured: true } });
  });
  await page.goto(path, { waitUntil: "networkidle" });
  const submit = page.locator("#lead-form [type=submit]");
  await page.fill("#pickup-zip", "10001");
  await page.fill("#dest-zip", "33101");
  await submit.click();
  await page.fill("#date", "2030-02-20");
  await page.selectOption("#size", "Studio");
  await submit.click();
  await page.fill("#firstName", "Test");
  await page.fill("#lastName", "Customer");
  await page.fill("#email", "test@example.com");
  await page.fill("#phone", "2025550123");
  await submit.click();
  await expect(page).toHaveURL(/thank-you$/);
  expect(posts).toHaveLength(1);
  return { ref: posts[0].ref_no, company: posts[0].source_company };
}

test("each partner keeps its own reference across clean returns, even when numbers match", async ({ page }) => {
  await page.goto("/tbm?ref_no=SAME-1", { waitUntil: "networkidle" });
  // A visitor who has only been to TBM brings nothing to the other pages.
  expect(await submitQuote(page, "/tbm-primes")).toEqual({ ref: undefined, company: "tbm_prime_leads" });
  expect(await submitQuote(page, "/top10")).toEqual({ ref: undefined, company: "top10_leads" });
  expect(await submitQuote(page, "/")).toEqual({ ref: undefined, company: "main_site" });

  await page.goto("/tbm-primes?ref_no=PRIME-2", { waitUntil: "networkidle" });
  await page.goto("/top10?ref_no=SAME-1", { waitUntil: "networkidle" });
  expect(await submitQuote(page, "/tbm#quote")).toEqual({ ref: "SAME-1", company: "tbm_leads" });
  expect(await submitQuote(page, "/tbm-primes#quote")).toEqual({ ref: "PRIME-2", company: "tbm_prime_leads" });
  expect(await submitQuote(page, "/top10#quote")).toEqual({ ref: "SAME-1", company: "top10_leads" });
});

test("Get a Quote on the TBM privacy page keeps the reference", async ({ page, context }) => {
  await page.goto("/tbm?ref_no=TBM-9", { waitUntil: "networkidle" });
  await page.goto("/tbm/privacy", { waitUntil: "networkidle" });
  const opened = context.waitForEvent("page");
  await page.getByRole("contentinfo").getByRole("link", { name: "Get a Quote" }).click();
  const quote = await opened;
  await expect(quote).toHaveURL("/tbm#quote");
  expect(await submitQuote(quote, "/tbm")).toEqual({ ref: "TBM-9", company: "tbm_leads" });
});
