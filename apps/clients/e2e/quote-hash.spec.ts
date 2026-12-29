import { expect, test } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:" + (process.env.CLIENTS_TEST_PORT || "3000"),
  channel: process.env.PLAYWRIGHT_CHANNEL,
});

for (const [from, to] of [
  ["/tbm?ref_no=a&gclid=b", "/tbm?ref_no=a&gclid=b"],
  ["/tbm?ref_no=a#quote", "/tbm?ref_no=a#quote"],
  ["/tbm#quote", "/tbm#quote"],
  ["/tbm#quote?ref_no=a&gclid=b", "/tbm?ref_no=a&gclid=b#quote"],
  ["/tbm#quote&ref_no=a%2Bb", "/tbm?ref_no=a%2Bb#quote"],
  ["/tbm?utm_source=x#quote?ref_no=a", "/tbm?utm_source=x&ref_no=a#quote"],
  ["/tbm-primes#quote?ref_no=a", "/tbm-primes?ref_no=a#quote"],
  ["/top10#quote?ref_no=a", "/top10?ref_no=a#quote"],
  ["/#quote?gclid=b", "/?gclid=b#quote"],
  ["/tbm%23quote", "/tbm"],
  ["/tbm%23quote?ref_no=a", "/tbm?ref_no=a"],
  ["/tbm/%23quote?ref_no=a", "/tbm?ref_no=a"],
  ["/tbm-primes%23quote?ref_no=a", "/tbm-primes?ref_no=a"],
  ["/top10%23quote?ref_no=a", "/top10?ref_no=a"],
  ["/%23quote?ref_no=a", "/?ref_no=a"],
]) {
  test(`${from} opens ${to}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    const response = await page.goto(from, { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page).toHaveURL(to);
    await expect(page.locator("#quote").getByLabel("Pickup ZIP code")).toBeInViewport();
    expect(errors).toEqual([]);
  });
}

for (const from of ["/tbm?ref_no=Ref42", "/tbm?ref_no=Ref42#quote", "/tbm#quote?ref_no=Ref42", "/tbm%23quote?ref_no=Ref42"]) {
  test(`${from} sends its reference with the lead`, async ({ page }) => {
    const posts: Record<string, unknown>[] = [];
    await page.route("**/api/quote", route => {
      posts.push(route.request().postDataJSON());
      return route.fulfill({ json: { leadCaptured: true } });
    });
    await page.goto(from, { waitUntil: "networkidle" });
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
    await expect(page).toHaveURL("/tbm/thank-you");
    expect(posts).toMatchObject([{ ref_no: "Ref42", source_company: "tbm_leads" }]);
  });
}
