import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { ALL_HTML_ROUTES, PAGE_ROUTES, ROUTES } from "./fixtures/expected";
import { gotoRoute, normalize } from "./helpers";

test.describe("axe accessibility audit", () => {
  for (const route of ALL_HTML_ROUTES) {
    test(`no critical or serious axe violations on ${route}`, async ({ page }) => {
      await gotoRoute(page, route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const serious = results.violations.filter(
        (violation) =>
          violation.impact === "critical" || violation.impact === "serious",
      );
      const report = serious.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes.map((node) => ({
          target: node.target,
          summary: node.failureSummary,
        })),
      }));
      expect(
        report,
        `axe critical/serious violations on ${route}:\n${JSON.stringify(report, null, 2)}`,
      ).toEqual([]);
    });
  }
});

test.describe("document structure", () => {
  for (const route of ALL_HTML_ROUTES) {
    test(`${route} has one h1 and the required landmarks`, async ({ page }) => {
      await gotoRoute(page, route);
      await expect(page.locator("h1"), `${route} h1 count`).toHaveCount(1);
      await expect(page.locator("main#main"), `${route} main`).toHaveCount(1);
      await expect(page.locator("header.site-header"), `${route} banner`).toHaveCount(1);
      await expect(page.locator("footer.site-footer"), `${route} contentinfo`).toHaveCount(1);

      const navs = page.locator("nav");
      const count = await navs.count();
      expect(count, `${route} should have labelled navigation`).toBeGreaterThan(0);
      const labels = await navs.evaluateAll((elements) =>
        elements.map((element) => element.getAttribute("aria-label")),
      );
      for (const label of labels) {
        expect(label, `${route} nav without aria-label`).toBeTruthy();
      }
    });
  }

  test("heading levels never skip a level on any page", async ({ page }) => {
    const problems: string[] = [];
    for (const route of ALL_HTML_ROUTES) {
      await gotoRoute(page, route);
      const levels = await page.locator("h1, h2, h3, h4, h5, h6").evaluateAll(
        (headings) =>
          headings.map((heading) => ({
            level: Number(heading.tagName.slice(1)),
            text: heading.textContent?.replace(/\s+/g, " ").trim() ?? "",
          })),
      );
      expect(levels[0]?.level, `${route} should start with h1`).toBe(1);
      for (let index = 1; index < levels.length; index += 1) {
        if (levels[index].level > levels[index - 1].level + 1) {
          problems.push(
            `${route}: h${levels[index - 1].level} "${levels[index - 1].text}" -> h${levels[index].level} "${levels[index].text}"`,
          );
        }
      }
    }
    expect(problems, `heading-level skips:\n${problems.join("\n")}`).toEqual([]);
  });
});

test.describe("keyboard and focus", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await gotoRoute(page, ROUTES.home);
  });

  test("the skip link is first, becomes visible on focus and targets main", async ({
    page,
    browserName,
  }) => {
    test.skip(
      browserName === "webkit",
      "WebKit headless does not Tab to links by default; covered in Chromium/Firefox",
    );
    await page.keyboard.press("Tab");
    const info = await page.evaluate(() => {
      const element = document.activeElement as HTMLElement | null;
      const box = element?.getBoundingClientRect();
      return {
        className: element?.className ?? "",
        href: element?.getAttribute("href"),
        top: box?.top ?? -1,
        bottom: box?.bottom ?? -1,
      };
    });
    expect(info.className).toContain("skip-link");
    expect(info.href).toBe("#main");
    expect(info.top, "skip link is off-screen when focused").toBeGreaterThanOrEqual(0);
    expect(info.bottom).toBeLessThanOrEqual(900);

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
    await expect(page.locator("main#main")).toHaveAttribute("tabindex", "-1");
  });

  test("keyboard order follows the DOM and no positive tabindex is used", async ({
    page,
    browserName,
  }) => {
    test.skip(
      browserName === "webkit",
      "WebKit headless does not Tab to links by default; covered in Chromium/Firefox",
    );
    const positive = await page.locator("[tabindex]").evaluateAll((elements) =>
      elements
        .map((element) => Number(element.getAttribute("tabindex")))
        .filter((value) => value > 0),
    );
    expect(positive, "positive tabindex values reorder focus").toEqual([]);

    const names: string[] = [];
    for (let index = 0; index < 7; index += 1) {
      await page.keyboard.press("Tab");
      names.push(
        normalize(
          await page.evaluate(() => {
            const element = document.activeElement as HTMLElement | null;
            return (
              element?.innerText ||
              element?.getAttribute("aria-label") ||
              element?.getAttribute("href") ||
              ""
            );
          }),
        ),
      );
    }
    expect(names[0]).toBe("Skip to content");
    expect(names[1]).toBe("Debangshu Chakraborty");
    expect(names.slice(2, 7)).toEqual(["Projects", "Log", "Skills", "About", "Contact"]);
  });

  test("every interactive element reached by keyboard shows a visible focus ring", async ({
    page,
  }) => {
    const failures: string[] = [];
    for (let index = 0; index < 10; index += 1) {
      await page.keyboard.press("Tab");
      const focus = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement | null;
        if (!element || element === document.body) return null;
        const style = getComputedStyle(element);
        return {
          name:
            element.innerText?.replace(/\s+/g, " ").trim() ||
            element.getAttribute("href") ||
            element.tagName,
          outlineStyle: style.outlineStyle,
          outlineWidth: parseFloat(style.outlineWidth),
        };
      });
      if (!focus) break;
      if (focus.outlineStyle === "none" || focus.outlineWidth < 2) {
        failures.push(
          `${focus.name}: outline ${focus.outlineStyle} ${focus.outlineWidth}px`,
        );
      }
    }
    expect(failures, `missing focus rings:\n${failures.join("\n")}`).toEqual([]);
  });
});

test.describe("motion, zoom and code blocks", () => {
  test("reduced-motion disables transitions and animations", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await gotoRoute(page, ROUTES.home);
    const state = await page.evaluate(() => {
      const icon = document.querySelector(".arrow-link .icon");
      const style = icon ? getComputedStyle(icon) : null;
      return {
        transitionDuration: style?.transitionDuration ?? "0s",
        scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
        animations: document.getAnimations().length,
      };
    });
    expect(parseFloat(state.transitionDuration)).toBeLessThanOrEqual(0.01);
    expect(state.scrollBehavior).toBe("auto");
    expect(state.animations).toBe(0);
  });

  test("code blocks, if present, are keyboard focusable", async ({ page }) => {
    for (const route of PAGE_ROUTES) {
      await gotoRoute(page, route);
      const blocks = page.locator(".prose pre");
      const count = await blocks.count();
      for (let index = 0; index < count; index += 1) {
        const tabindex = await blocks.nth(index).getAttribute("tabindex");
        expect(tabindex, `${route} pre ${index + 1} must be focusable`).not.toBeNull();
        expect(Number(tabindex)).toBeGreaterThanOrEqual(0);
      }
    }
  });

  test("external links announce that they open in a new tab", async ({ page }) => {
    const problems: string[] = [];
    for (const route of ALL_HTML_ROUTES) {
      await gotoRoute(page, route);
      const links = await page.locator("a[href^='http']").evaluateAll((anchors) =>
        anchors.map((anchor) => ({
          href: anchor.getAttribute("href") ?? "",
          text: anchor.textContent?.replace(/\s+/g, " ").trim() ?? "",
        })),
      );
      for (const link of links) {
        if (!link.text.toLowerCase().includes("opens in a new tab")) {
          problems.push(`${route} ${link.href}`);
        }
      }
    }
    expect(problems, `external links without a new-tab notice:\n${problems.join("\n")}`).toEqual(
      [],
    );
  });
});
