import { expect, test } from "@playwright/test";
import { NOT_FOUND_H1, ROUTES } from "./fixtures/expected";

const ROUTE_EXPECTATIONS: Array<{ route: string; type: RegExp; label: string }> = [
  { route: ROUTES.home, type: /^text\/html/, label: "home" },
  { route: ROUTES.projects, type: /^text\/html/, label: "projects index" },
  { route: ROUTES.project, type: /^text\/html/, label: "project detail" },
  { route: ROUTES.log, type: /^text\/html/, label: "log index" },
  { route: ROUTES.notFoundFile, type: /^text\/html/, label: "404 document" },
  { route: ROUTES.rss, type: /xml/, label: "RSS feed" },
  { route: ROUTES.sitemap, type: /xml/, label: "sitemap index" },
  { route: ROUTES.sitemapChild, type: /xml/, label: "sitemap child" },
  { route: ROUTES.robots, type: /^text\/plain/, label: "robots" },
];

test.describe("route smoke", () => {
  for (const { route, type, label } of ROUTE_EXPECTATIONS) {
    test(`${label} (${route}) returns 200 with the expected content type`, async ({
      request,
    }) => {
      const response = await request.get(route);
      expect(response.status(), `${route} status`).toBe(200);
      expect(response.headers()["content-type"] ?? "", `${route} content-type`).toMatch(
        type,
      );
      const body = await response.text();
      expect(body.length, `${route} should not be empty`).toBeGreaterThan(0);
    });
  }

  test("an unknown path returns a 404 with the custom page, one h1 and noindex", async ({
    page,
  }) => {
    const response = await page.goto("/portfolio/this-route-does-not-exist/");
    expect(response, "missing route returned no response").not.toBeNull();
    expect(response!.status(), "missing path should be HTTP 404").toBe(404);

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(NOT_FOUND_H1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/i,
    );
    await expect(page.locator("main#main")).toBeVisible();
  });

  test("the 404 document carries the same custom heading and noindex", async ({ page }) => {
    await page.goto(ROUTES.notFoundFile);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(NOT_FOUND_H1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/i,
    );
  });

  test("HTML routes do not redirect away from the /portfolio/ base path", async ({
    request,
  }) => {
    for (const route of [ROUTES.home, ROUTES.projects, ROUTES.project, ROUTES.log]) {
      const response = await request.get(route, { maxRedirects: 0 });
      expect(response.status(), `${route} should be a direct 200`).toBe(200);
    }
  });
});
