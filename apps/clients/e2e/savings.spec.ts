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
    // A page still settling can slide the tag out from under a still pointer, so hover again.
    await expect(async () => {
      await tag.hover();
      await expect(tag).toHaveCSS("animation-name", "tag-wobble", { timeout: 1000 });
      await expect(tag).toHaveCSS("animation-iteration-count", "1", { timeout: 1000 });
      await expect(tag).toHaveCSS("scale", "1.035", { timeout: 1000 });
    }).toPass({ timeout: 15000 });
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
    // The tap lasts 480 ms, too short to poll. Read the style as the animation ends.
    const atEnd = tag.evaluate(element => new Promise(resolve => {
      element.addEventListener("animationend", event => {
        const { animationName, scale } = getComputedStyle(element);
        resolve({ ended: (event as AnimationEvent).animationName, animationName, scale });
      }, { once: true });
    }));
    await tag.tap();
    expect(await atEnd).toEqual({ ended: "tag-wobble", animationName: "tag-wobble", scale: "1.035" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await expect(tag).toHaveCSS("animation-name", "none");
  });
});
