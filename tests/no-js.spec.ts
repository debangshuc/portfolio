import { expect, test } from "@playwright/test";
import { NOT_FOUND_H1, ROUTES, SITE } from "./fixtures/expected";
import { gotoRoute } from "./helpers";

test.use({ javaScriptEnabled: false });

test.describe("no-JavaScript support", () => {
  test("the homepage content and desktop navigation render without JS", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await gotoRoute(page, ROUTES.home);

    await expect(page.locator("h1")).toHaveText(SITE.name);
    await expect(page.locator("#projects")).toBeVisible();
    await expect(page.locator("#skills")).toBeVisible();
    await expect(page.locator("#open-source")).toBeVisible();
    await expect(page.locator("#about")).toBeVisible();
    await expect(page.locator("#contact")).toBeVisible();

    const nav = page.locator(".nav--desktop");
    await expect(nav).toBeVisible();
    await expect(nav.locator("a")).toHaveCount(5);
    await expect(nav.locator('a[href="/portfolio/projects/"]')).toBeVisible();

    await expect(page.locator(".contact__email")).toHaveAttribute(
      "href",
      `mailto:${SITE.email}`,
    );
    await expect(page.locator(".contact__email")).toBeVisible();
  });

  test("the mobile menu is usable without JS", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await gotoRoute(page, ROUTES.home);

    const menu = page.locator("details.mobile-menu");
    await expect(menu).toBeVisible();
    await expect(menu).not.toHaveAttribute("open", "");

    await menu.locator("summary").click();
    await expect(menu).toHaveAttribute("open", "");
    await expect(menu.locator(".nav--mobile a")).toHaveCount(5);

    await menu.locator('.nav--mobile a[href="/portfolio/projects/"]').click();
    await expect(page).toHaveURL(/\/portfolio\/projects\/$/);
    await expect(page.locator("h1")).toHaveText("Projects");
  });

  test("project content and figures are server-rendered without JS", async ({ page }) => {
    await gotoRoute(page, ROUTES.project);
    await expect(page.locator("h1")).toHaveText("Particle Simulation");
    for (const heading of [
      "The problem",
      "Approach and decisions",
      "Implementation notes",
      "What I learned",
      "Next",
    ]) {
      await expect(page.locator(".prose h2", { hasText: heading })).toBeVisible();
    }
    await expect(page.locator(".prose figure img")).toHaveCount(2);
    const loaded = await page.locator(".prose figure img").evaluateAll((images) =>
      (images as HTMLImageElement[]).every((image) => image.naturalWidth > 0),
    );
    expect(loaded, "figure images should load without JS").toBe(true);
  });

  test("the custom 404 and its recovery links work without JS", async ({ page }) => {
    const response = await page.goto("/portfolio/no-such-page/");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toHaveText(NOT_FOUND_H1);
    const recovery = page.locator('nav[aria-label="Recovery"] a');
    await expect(recovery).toHaveCount(3);
    await expect(recovery.nth(0)).toHaveAttribute("href", "/portfolio/");
    await expect(recovery.nth(1)).toHaveAttribute("href", "/portfolio/projects/");
    await expect(recovery.nth(2)).toHaveAttribute("href", "/portfolio/log/");
  });

  test("the log empty state and contact are readable without JS", async ({ page }) => {
    await gotoRoute(page, ROUTES.log);
    await expect(page.locator(".empty-state")).toContainText("No posts yet.");
    await expect(page.locator(".empty-state a")).toHaveAttribute(
      "href",
      `mailto:${SITE.email}`,
    );
  });
});
