import { expect, test } from "@playwright/test";
import { ROUTES } from "./fixtures/expected";
import { gotoRoute } from "./helpers";

const GOATCOUNTER_SRC = "https://gc.zgo.at/count.js";
const GOATCOUNTER_ENDPOINT = "https://debangshu.goatcounter.com/count";

async function stubAnalytics(page: import("@playwright/test").Page) {
  await page.route("https://gc.zgo.at/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: "/* QA stub: third-party analytics is not executed in this suite */",
    }),
  );
}

test.describe("GoatCounter analytics and privacy", () => {
  test("the production build emits exactly one GoatCounter script for site debangshu", async ({
    page,
  }) => {
    await stubAnalytics(page);
    await gotoRoute(page, ROUTES.home);

    const scripts = page.locator('script[src="' + GOATCOUNTER_SRC + '"]');
    await expect(scripts, "GoatCounter script count").toHaveCount(1);
    await expect(scripts).toHaveAttribute("data-goatcounter", GOATCOUNTER_ENDPOINT);
    await expect(scripts).toHaveAttribute("async", "");

    const allScripts = await page.locator("script[src]").evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("src") ?? ""),
    );
    expect(allScripts, "unexpected third-party scripts").toEqual([GOATCOUNTER_SRC]);
  });

  test("the analytics script is non-blocking and only appears at the end of body", async ({
    page,
  }) => {
    await stubAnalytics(page);
    await gotoRoute(page, ROUTES.home);

    const info = await page.evaluate(() => {
      const script = document.querySelector(
        'script[src="https://gc.zgo.at/count.js"]',
      ) as HTMLScriptElement | null;
      return script
        ? {
            async: script.async,
            defer: script.defer,
            parent: script.parentElement?.tagName ?? "",
            inHead: Boolean(script.closest("head")),
          }
        : null;
    });
    expect(info, "analytics script missing").not.toBeNull();
    expect(info!.async || info!.defer, "analytics script blocks rendering").toBe(true);
    expect(info!.inHead, "analytics script is in head").toBe(false);
    expect(info!.parent.toLowerCase()).toBe("body");

    const blockingThirdParty = await page.locator("script[src^='http']").evaluateAll(
      (elements) =>
        (elements as HTMLScriptElement[])
          .filter((element) => !element.async && !element.defer)
          .map((element) => element.src),
    );
    expect(blockingThirdParty, "render-blocking third-party scripts").toEqual([]);
  });

  test("the site sets no cookies and no first-party storage", async ({ page, context }) => {
    await stubAnalytics(page);
    await gotoRoute(page, ROUTES.home);
    await page.waitForTimeout(300);

    const state = await page.evaluate(() => ({
      cookie: document.cookie,
      localStorageLength: window.localStorage.length,
      sessionStorageLength: window.sessionStorage.length,
    }));
    expect(state.cookie, "document.cookie should be empty").toBe("");
    expect(state.localStorageLength, "localStorage should be unused").toBe(0);
    expect(state.sessionStorageLength, "sessionStorage should be unused").toBe(0);

    const cookies = await context.cookies();
    expect(cookies, "browser context cookies").toEqual([]);
  });

  test("there is no consent banner or cookie prompt", async ({ page }) => {
    await stubAnalytics(page);
    await gotoRoute(page, ROUTES.home);
    const text = (await page.locator("body").innerText()).toLowerCase();
    expect(text).not.toMatch(/accept all cookies|manage cookies|cookie consent|consent banner/);
    expect(text).not.toMatch(/we value your privacy/);
    await expect(
      page.locator(
        '[class*="consent"], [id*="consent"], [class*="cookie-banner"], [id*="cookie-banner"]',
      ),
    ).toHaveCount(0);
  });

  test("analytics is present on every HTML template in the production build", async ({
    page,
  }) => {
    await stubAnalytics(page);
    for (const route of [ROUTES.projects, ROUTES.project, ROUTES.log, ROUTES.notFoundFile]) {
      await gotoRoute(page, route);
      await expect(
        page.locator(`script[src="${GOATCOUNTER_SRC}"]`),
        `${route} analytics`,
      ).toHaveCount(1);
    }
  });
});
