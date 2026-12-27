import { expect, test } from "playwright/test";

test.use({
  baseURL: "http://127.0.0.1:" + (process.env.CLIENTS_TEST_PORT || "3000"),
  channel: process.env.PLAYWRIGHT_CHANNEL,
});

test("each savings tag enlarges and wobbles once on hover, respecting reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#moving-savings", { waitUntil: "networkidle" });
  const tags = page.locator(".tag");
  await expect(tags).toHaveCount(3);
  for (const tag of await tags.all()) {
    await tag.hover();
    await expect(tag).toHaveCSS("animation-name", "tag-wobble");
    await expect(tag).toHaveCSS("animation-iteration-count", "1");
    await expect(tag).toHaveCSS("scale", "1.035");
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(tags.last()).toHaveCSS("animation-name", "none");
  await expect(tags.last()).toHaveCSS("scale", "none");
});

test.describe("touch", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 320, height: 568 } });

  test("tapping returns the tag to rest and keeps the page within the viewport", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/tbm#moving-savings", { waitUntil: "networkidle" });
    const tag = page.locator(".tag").nth(1);
    await tag.tap();
    await expect(tag).toHaveCSS("animation-name", "tag-wobble");
    await expect(tag).toHaveCSS("scale", "1.035");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await expect(tag).toHaveCSS("animation-name", "none");
  });
});
