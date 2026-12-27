import { expect, test } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:" + (process.env.CLIENTS_TEST_PORT || "3000"),
  channel: process.env.PLAYWRIGHT_CHANNEL,
  contextOptions: { reducedMotion: "reduce" },
});

for (const [width, visibleCount] of [[320, 1], [390, 1], [768, 2], [1280, 3]]) {
  test(`reviews move one card at a time at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/top10#reviews", { waitUntil: "networkidle" });
    const row = page.getByRole("list", { name: "Customer reviews" });
    const cards = row.locator(".review");
    const next = page.getByRole("button", { name: "More reviews" });
    const previous = page.getByRole("button", { name: "Previous review" });
    const count = await cards.count();
    const visible = () => row.evaluate(track => {
      const bounds = track.getBoundingClientRect();
      return [...track.children].flatMap((card, i) => {
        const rect = card.getBoundingClientRect();
        return rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1 ? [i] : [];
      });
    });
    expect(await visible()).toHaveLength(visibleCount);
    expect(count).toBe(8);
    if (width < 640) {
      await expect(next).toBeHidden();
      await row.focus();
      await page.keyboard.press("ArrowRight");
      await expect.poll(async () => (await visible())[0]).toBe(1);
      return;
    }
    await expect(previous).toBeDisabled();
    const track = (await row.boundingBox())!;
    for (const button of [previous, next]) {
      const rect = (await button.boundingBox())!;
      expect(rect.y + rect.height).toBeLessThanOrEqual(track.y);
    }
    for (let i = 1; i <= count - visibleCount; i++) {
      await next.click();
      await expect.poll(async () => (await visible())[0]).toBe(i);
    }
    await previous.click();
    await expect.poll(async () => (await visible())[0]).toBe(count - visibleCount - 1);
    await next.click();
    await expect.poll(async () => (await visible())[0]).toBe(count - visibleCount);
    await expect(next).toBeDisabled();
    await expect(page.locator("#services + #reviews")).toHaveCount(1);
    await expect(page.locator("#reviews a[href*='bbb.org']")).toHaveCount(0);
  });
}
