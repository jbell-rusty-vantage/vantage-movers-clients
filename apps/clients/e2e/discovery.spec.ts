import { expect, test } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:" + (process.env.CLIENTS_TEST_PORT || "3000"),
  channel: process.env.PLAYWRIGHT_CHANNEL,
});

const origin = "https://vantagemoves.com";

test("the root llms.txt describes the broker and links only to working pages", async ({ request }) => {
  const response = await request.get("/llms.txt");
  expect(response.headers()["content-type"]).toContain("text/plain");
  const text = await response.text();
  expect(text).toContain("USDOT 4078939, MC 1551322");
  expect(text).toContain("(888) 477-9232");
  expect(text).toContain("Vantage is not the carrier");
  expect(text).toContain("nationwide network of independent motor carriers");
  expect(text).toContain("not Vantage prices");
  const paths = [...text.matchAll(/\]\(https:\/\/vantagemoves\.com([^)#]*)/g)].map(match => match[1]);
  expect(paths.length).toBeGreaterThan(4);
  for (const path of paths) expect((await request.get(path)).status(), path).toBe(200);
});

for (const [path, name] of [
  ["/top10", "Top 10 Movers"],
  ["/tbm", "Best Moving"],
  ["/tbm-primes", "Prime Moving Experts"],
]) {
  test(path + "/llms.txt names the partner and gives only the main number", async ({ request }) => {
    const response = await request.get(path + "/llms.txt");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/plain");
    const text = await response.text();
    expect(text).toContain(`page for ${name} visitors`);
    expect(text).toContain(`${origin}${path}#quote`);
    // A tracked number here would credit the partner with calls it did not send.
    expect(text.match(/\(8\d\d\) \d{3}-\d{4}/g)).toEqual(["(888) 477-9232"]);
  });
}

test("the sitemap lists Vantage's own pages and robots.txt points to it", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  expect(urls).toEqual(["", "privacy", "terms", "sms-privacy", "sms-terms", "cancellation", "consumer-information"]
    .map(path => `${origin}/${path}`));
  for (const url of urls) expect((await request.get(new URL(url).pathname)).status(), url).toBe(200);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  expect((await request.get("/unknown/llms.txt")).status()).toBe(404);
});

test("shared links show the preview image and each page's own title", async ({ page, request }) => {
  for (const path of ["/", "/top10", "/privacy"]) {
    await page.goto(path);
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(image).toMatch(/\/opengraph-image/);
    expect((await request.get(new URL(image!).pathname)).headers()["content-type"]).toBe("image/jpeg");
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", await page.title());
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  }
});
