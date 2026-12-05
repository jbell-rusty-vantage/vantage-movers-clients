import { expect, test } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:3000",
  channel: process.env.PLAYWRIGHT_CHANNEL,
  contextOptions: { reducedMotion: "reduce" },
});

for (const [width, visibleCount] of [[320, 1], [390, 1], [768, 2], [1280, 3]]) {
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
    const track = (await row.boundingBox())!;
    const left = (await previous.boundingBox())!;
    const right = (await next.boundingBox())!;
    expect(left.x + left.width).toBeLessThanOrEqual(track.x);
    expect(right.x).toBeGreaterThanOrEqual(track.x + track.width - 1);
    for (const button of [left, right]) {
      expect(Math.abs(button.y + button.height / 2 - track.y - track.height / 2)).toBeLessThan(1);
    }
    for (let i = 1; i <= count - visibleCount; i++) {
      await next.click();
      await expect.poll(async () => (await visible())[0]).toBe(i);
    }
    await previous.click();
    await expect.poll(async () => (await visible())[0]).toBe(count - visibleCount - 1);
    await next.click();
    await expect.poll(async () => (await visible())[0]).toBe(count - visibleCount);
    await next.click();
    await expect.poll(async () => (await visible())[0]).toBe(0);
    await expect(previous).toBeDisabled();
    await expect(page.locator(".truststrip + .arrival__offer + #reviews")).toHaveCount(1);
    await expect(page.locator("#reviews a[href*='bbb.org']")).toHaveCount(0);
  });
}
