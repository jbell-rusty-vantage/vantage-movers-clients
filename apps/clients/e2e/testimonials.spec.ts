import { expect, test } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:3000",
  channel: process.env.PLAYWRIGHT_CHANNEL,
  contextOptions: { reducedMotion: "reduce" },
});

for (const [width, visibleCount] of [[390, 1], [768, 2], [1280, 3]]) {
  test(`reviews move one card at a time at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/top10#reviews", { waitUntil: "networkidle" });
    const row = page.getByRole("region", { name: "Customer reviews" });
    const cards = row.locator("figure");
    const next = page.getByRole("button", { name: "Next review" });
    const previous = page.getByRole("button", { name: "Previous review" });
    const count = await cards.count();
    await expect(previous).toBeDisabled();
    const visible = () => row.evaluate(track => {
      const bounds = track.getBoundingClientRect();
      return [...track.children].flatMap((card, i) => {
        const rect = card.getBoundingClientRect();
        return rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1 ? [i] : [];
      });
    });
    expect(await visible()).toHaveLength(visibleCount);
    for (let i = 1; i <= count - visibleCount; i++) {
      await next.click();
      await expect.poll(async () => (await visible())[0]).toBe(i);
    }
    await expect(next).toBeDisabled();
    await previous.click();
    await expect.poll(async () => (await visible())[0]).toBe(count - visibleCount - 1);
    await expect(page.locator("#reviews + .arrival__offer + #what-sets-us-apart")).toHaveCount(1);
    await expect(page.locator("#reviews img[src*='BBB']")).toHaveCount(0);
  });
}
