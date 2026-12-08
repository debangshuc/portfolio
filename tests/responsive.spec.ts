import { expect, test } from "@playwright/test";
import { ALL_HTML_ROUTES, PAGE_ROUTES, RESPONSIVE_WIDTHS, ROUTES } from "./fixtures/expected";
import { gotoRoute } from "./helpers";

async function horizontalOverflow(page: import("@playwright/test").Page) {
  return page.evaluate(() => {
    const documentElement = document.documentElement;
    return {
      scrollWidth: documentElement.scrollWidth,
      clientWidth: documentElement.clientWidth,
      bodyScrollWidth: document.body.scrollWidth,
      innerWidth: window.innerWidth,
    };
  });
}

test.describe("responsive layout", () => {
  for (const width of RESPONSIVE_WIDTHS) {
    test(`no page-level horizontal scroll at ${width}px on every template`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const route of ALL_HTML_ROUTES) {
        await gotoRoute(page, route);
        const overflow = await horizontalOverflow(page);
        expect(
          overflow.scrollWidth,
          `${route} at ${width}px: scrollWidth ${overflow.scrollWidth} > clientWidth ${overflow.clientWidth}`,
        ).toBeLessThanOrEqual(overflow.clientWidth + 1);
      }
    });
  }

  test("the header is 64px, sticky, opaque and stays at the top while scrolling", async ({
    page,
  }) => {
    for (const width of RESPONSIVE_WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      await gotoRoute(page, ROUTES.home);
      const header = page.locator("header.site-header");
      const style = await header.evaluate((element) => {
        const computed = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        return {
          height: box.height,
          position: computed.position,
          top: computed.top,
          backgroundColor: computed.backgroundColor,
          zIndex: computed.zIndex,
        };
      });
      expect(style.height, `header height at ${width}px`).toBeCloseTo(64, 0);
      expect(style.position, `header position at ${width}px`).toBe("sticky");
      expect(style.top).toBe("0px");
      expect(style.backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
      expect(Number(style.zIndex)).toBeGreaterThan(0);

      await page.evaluate(() => window.scrollTo(0, 500));
      await page.waitForTimeout(50);
      const top = await header.evaluate((element) => element.getBoundingClientRect().top);
      expect(Math.abs(top), `sticky header top after scroll at ${width}px`).toBeLessThanOrEqual(1);
    }
  });

  test("the mobile menu is a native disclosure that opens, closes on Escape and navigates", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await gotoRoute(page, ROUTES.home);

    await expect(page.locator(".nav--desktop")).toBeHidden();
    const menu = page.locator("details.mobile-menu");
    await expect(menu).toBeVisible();
    const summary = menu.locator("summary");
    await expect(summary).toContainText("Menu");

    await summary.click();
    await expect(menu).toHaveAttribute("open", "");
    await expect(menu.locator(".nav--mobile")).toBeVisible();
    await expect(menu.locator(".nav--mobile a")).toHaveCount(5);

    await page.keyboard.press("Escape");
    await expect(menu).not.toHaveAttribute("open", "");
    await expect(summary).toBeFocused();

    await summary.click();
    await menu.locator('.nav--mobile a[href="/portfolio/projects/"]').click();
    await expect(page).toHaveURL(/\/portfolio\/projects\/$/);
    await expect(page.locator("h1")).toHaveText("Projects");
  });

  test("desktop navigation replaces the disclosure from 768px upwards", async ({ page }) => {
    for (const width of [768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await gotoRoute(page, ROUTES.home);
      await expect(page.locator(".nav--desktop"), `desktop nav at ${width}px`).toBeVisible();
      await expect(page.locator("details.mobile-menu"), `mobile menu at ${width}px`).toBeHidden();
      await expect(page.locator(".nav--desktop a")).toHaveCount(5);
    }
  });

  test("project rows stack on mobile and become columns on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await gotoRoute(page, ROUTES.projects);
    const mobile = await page.locator(".project-entry").first().evaluate((entry) => {
      const main = entry.querySelector(".project-entry__main")!.getBoundingClientRect();
      const meta = entry.querySelector(".project-entry__meta")!.getBoundingClientRect();
      return { main: { x: main.x, y: main.y }, meta: { x: meta.x, y: meta.y } };
    });
    expect(Math.abs(mobile.meta.x - mobile.main.x), "mobile meta aligns under main").toBeLessThanOrEqual(2);
    expect(mobile.meta.y, "mobile meta sits below main").toBeGreaterThan(mobile.main.y);

    await page.setViewportSize({ width: 1024, height: 900 });
    await gotoRoute(page, ROUTES.projects);
    const desktop = await page.locator(".project-entry").first().evaluate((entry) => {
      const main = entry.querySelector(".project-entry__main")!.getBoundingClientRect();
      const meta = entry.querySelector(".project-entry__meta")!.getBoundingClientRect();
      return { mainX: main.x, metaX: meta.x };
    });
    expect(desktop.metaX, "desktop meta column sits to the right").toBeGreaterThan(
      desktop.mainX + 100,
    );
  });

  test("every page survives a 200% zoom proxy without horizontal scroll", async ({ page }) => {
    // 1280x960 at 200% zoom behaves like a 640x480 CSS viewport.
    await page.setViewportSize({ width: 640, height: 480 });
    for (const route of PAGE_ROUTES) {
      await gotoRoute(page, route);
      const overflow = await horizontalOverflow(page);
      expect(
        overflow.scrollWidth,
        `${route} reflows horizontally at a 200% zoom proxy`,
      ).toBeLessThanOrEqual(overflow.clientWidth + 1);
    }
  });

  test("anchor targets are not obscured by the sticky header", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${ROUTES.home}#about`);
    await expect(page.locator("#about")).toBeVisible();
    const positions = await page.evaluate(() => {
      const header = document.querySelector("header.site-header")!.getBoundingClientRect();
      const section = document.querySelector("#about")!.getBoundingClientRect();
      return { headerBottom: header.bottom, sectionTop: section.top };
    });
    expect(
      positions.sectionTop,
      `#about top ${positions.sectionTop} is obscured by header bottom ${positions.headerBottom}`,
    ).toBeGreaterThanOrEqual(positions.headerBottom - 1);
  });
});
