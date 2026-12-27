import { expect, test } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:" + (process.env.CLIENTS_TEST_PORT || "3000"),
  channel: process.env.PLAYWRIGHT_CHANNEL,
});

// Serve the local build under each campaign URL. Fulfill every request here,
// including the provider loader, so this test never contacts a live campaign.
for (const [url, tag] of [
  ["https://vantagemoves.com/top10?ref_no=test", "1666/0059077809"],
  ["https://vantagequotes.com/tbm", "2054/1311993143"],
  ["https://vantagequotes.com/tbm-primes", "2054/1311993143"],
  ["https://vantagemoves.com/tbm", "2054/1311993143"],
  ["https://vantagemoves.com/tbm-primes", "2054/1311993143"],
  ["https://vantagemoves.com/getmovers", "2009/2140176962"],
  ["https://vantagemoves.com/", null],
  ["https://preview.example/tbm", null],
  ["https://vantagequotes.com/top10", null],
  ["https://vantagemoves.com/tbm/thank-you", null],
] as const) {
  test("Invoca on " + url, async ({ page, request, baseURL }) => {
    const tags: string[] = [];
    await page.route("**/*", async route => {
      const target = new URL(route.request().url());
      if (target.href === "https://solutions.invocacdn.com/js/invoca-latest.min.js") {
        tags.push(await page.evaluate(() => window.InvocaTagId ?? "unset"));
        return route.fulfill({ contentType: "application/javascript", body: "" });
      }
      if (target.origin !== new URL(url).origin || target.pathname.startsWith("/_vercel/")) {
        return route.abort();
      }
      const local = new URL(baseURL!);
      local.pathname = target.pathname;
      local.search = target.search;
      const response = await request.get(local.href, { maxRedirects: 0 });
      return route.fulfill({ response });
    });
    await page.goto(url, { waitUntil: "networkidle" });
    expect(tags).toEqual(tag ? [tag] : []);
  });
}
