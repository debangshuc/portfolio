import { expect, test } from "@playwright/test";
import {
  ALL_HTML_ROUTES,
  ROUTES,
  SECTION_NUMBERS,
  SECTION_TITLES,
} from "./fixtures/expected";
import { gotoRoute, normalize } from "./helpers";

test.describe("design tokens and typography", () => {
  test("charcoal, ivory, muted grey and sage tokens are the source of truth", async ({
    page,
  }) => {
    await gotoRoute(page, ROUTES.home);
    const tokens = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      return {
        bg: style.getPropertyValue("--color-bg").trim(),
        text: style.getPropertyValue("--color-text").trim(),
        muted: style.getPropertyValue("--color-text-secondary").trim(),
        accent: style.getPropertyValue("--color-accent").trim(),
      };
    });

    expect(tokens.bg.toLowerCase()).toBe("#111315");
    expect(tokens.text.toLowerCase()).toBe("#e6e6e1");
    expect(tokens.muted.toLowerCase()).toBe("#858b90");
    expect(tokens.accent.toLowerCase()).toBe("#9ab99f");

    const applied = await page.evaluate(() => {
      const body = getComputedStyle(document.body);
      const mark = document.querySelector(".wordmark__mark");
      return {
        background: body.backgroundColor,
        color: body.color,
        accentBackground: mark ? getComputedStyle(mark).backgroundColor : null,
      };
    });
    expect(applied.background).toBe("rgb(17, 19, 21)");
    expect(applied.color).toBe("rgb(230, 230, 225)");
    expect(applied.accentBackground).toBe("rgb(154, 185, 159)");
  });

  test("Space Grotesk, Inter and IBM Plex Mono are applied to their roles", async ({
    page,
  }) => {
    await gotoRoute(page, ROUTES.home);
    const fonts = await page.evaluate(() => ({
      heading: getComputedStyle(document.querySelector("h1")!).fontFamily,
      body: getComputedStyle(document.body).fontFamily,
      meta: getComputedStyle(document.querySelector(".section-header__index")!)
        .fontFamily,
    }));
    expect(fonts.heading).toContain("Space Grotesk");
    expect(fonts.body).toContain("Inter");
    expect(fonts.meta).toContain("IBM Plex Mono");
  });
});

test.describe("flat visual system", () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, ROUTES.home);
  });

  test("no element uses a box shadow, text shadow, glow or blur", async ({ page }) => {
    const offenders = await page.evaluate(() => {
      const out: string[] = [];
      for (const element of Array.from(document.querySelectorAll("*"))) {
        const style = getComputedStyle(element);
        const filter = style.getPropertyValue("filter");
        const backdrop = style.getPropertyValue("backdrop-filter");
        if (style.boxShadow !== "none") out.push(`box-shadow on ${element.tagName.toLowerCase()}.${element.className}`);
        if (style.textShadow !== "none") out.push(`text-shadow on ${element.tagName.toLowerCase()}.${element.className}`);
        if (filter !== "none" && filter.includes("blur")) out.push(`blur filter on ${element.tagName.toLowerCase()}`);
        if (backdrop !== "none" && backdrop.includes("blur")) out.push(`backdrop blur on ${element.tagName.toLowerCase()}`);
      }
      return out;
    });
    expect(offenders, `shadow/glow offenders:\n${offenders.join("\n")}`).toEqual([]);
  });

  test("radii on key UI stay at 0-2 px", async ({ page }) => {
    const offenders = await page.evaluate(() => {
      const selectors = [
        "a",
        "button",
        "summary",
        "details",
        "article",
        ".status-badge",
        ".tech-list",
        ".project-entry",
        ".contribution",
        ".figure",
        ".empty-state",
        "pre",
        "code",
        ".contact__email",
      ].join(", ");
      const out: string[] = [];
      for (const element of Array.from(document.querySelectorAll(selectors))) {
        const style = getComputedStyle(element);
        if (style.display === "none") continue;
        const radius = style.borderRadius;
        const box = element.getBoundingClientRect();
        const isCircle = radius.includes("50%");
        if (isCircle && box.width <= 8 && box.height <= 8) continue;
        const values = (radius.match(/-?\d+(?:\.\d+)?/g) ?? ["0"]).map(Number);
        if (values.some((value) => value > 2)) {
          out.push(
            `${element.tagName.toLowerCase()}.${element.className || "(no class)"} -> ${radius}`,
          );
        }
      }
      return out;
    });
    expect(offenders, `large radii:\n${offenders.join("\n")}`).toEqual([]);
  });

  test("project entries are editorial rows, not boxed cards", async ({ page }) => {
    const entry = page.locator(".project-entry").first();
    await expect(entry).toBeVisible();
    const style = await entry.evaluate((element) => {
      const computed = getComputedStyle(element);
      return {
        background: computed.backgroundColor,
        borderTop: computed.borderTopWidth,
        borderLeft: computed.borderLeftWidth,
        borderRight: computed.borderRightWidth,
        borderBottom: computed.borderBottomWidth,
        radius: computed.borderRadius,
        shadow: computed.boxShadow,
      };
    });
    expect(["rgba(0, 0, 0, 0)", "transparent"]).toContain(style.background);
    expect(style.borderTop).toBe("0px");
    expect(style.borderLeft).toBe("0px");
    expect(style.borderRight).toBe("0px");
    expect(style.borderBottom).not.toBe("0px");
    expect(style.shadow).toBe("none");
    expect(parseFloat(style.radius)).toBeLessThanOrEqual(2);
  });

  test("no gradients are used outside the static homepage hero grid", async ({
    page,
  }) => {
    const offenders = await page.evaluate(() => {
      const out: string[] = [];
      for (const element of Array.from(document.querySelectorAll("*"))) {
        const style = getComputedStyle(element);
        const values = [
          style.backgroundImage,
          style.getPropertyValue("mask-image"),
          style.getPropertyValue("-webkit-mask-image"),
        ];
        if (values.some((value) => value.includes("gradient"))) {
          if (!element.classList.contains("hero-grid")) {
            out.push(
              `${element.tagName.toLowerCase()}.${element.className || "(no class)"}`,
            );
          }
        }
      }
      return out;
    });
    expect(offenders, `gradient offenders:\n${offenders.join("\n")}`).toEqual([]);
  });

  test("the hero grid appears on the homepage only and is static", async ({ page }) => {
    const home = page.locator(".hero-grid");
    await expect(home).toHaveCount(1);
    const animation = await home.evaluate((element) => {
      const style = getComputedStyle(element);
      return { animationName: style.animationName, position: style.position };
    });
    expect(animation.animationName).toBe("none");
    expect(animation.position).toBe("absolute");

    for (const route of [ROUTES.projects, ROUTES.project, ROUTES.log, ROUTES.notFoundFile]) {
      await page.goto(route);
      await expect(page.locator(".hero-grid"), `${route} must not have the hero grid`).toHaveCount(
        0,
      );
    }
  });

  test("section numbering is sequential 01-05 with the log hidden", async ({ page }) => {
    const numbers = (await page.locator(".section-header__index").allInnerTexts()).map(
      normalize,
    );
    expect(numbers).toEqual([...SECTION_NUMBERS]);

    const titles = (await page.locator(".section .section-header h2").allInnerTexts()).map(
      normalize,
    );
    expect(titles).toEqual([...SECTION_TITLES]);

    await expect(page.locator("#log")).toHaveCount(0);
  });

  test("no fake terminal, skill bars or progress widgets exist", async ({ page }) => {
    await expect(
      page.locator("progress, meter, [role='progressbar'], .terminal, [class*='skill-bar']"),
    ).toHaveCount(0);
    await expect(page.locator("#skills dl.skills")).toHaveCount(1);
  });

  test("status is a text label, not colour alone", async ({ page }) => {
    const badge = page.locator(".status-badge").first();
    await expect(badge).toContainText("Prototype");
    await expect(badge.locator(".status-badge__dot")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  test("all pages share the dark palette and no pure black/white surfaces", async ({
    page,
  }) => {
    for (const route of ALL_HTML_ROUTES) {
      await page.goto(route);
      const background = await page.evaluate(
        () => getComputedStyle(document.body).backgroundColor,
      );
      const text = await page.evaluate(() => getComputedStyle(document.body).color);
      expect(background, `${route} background`).not.toBe("rgb(0, 0, 0)");
      expect(background, `${route} background`).not.toBe("rgb(255, 255, 255)");
      expect(text, `${route} text`).not.toBe("rgb(255, 255, 255)");
    }
  });
});

test.describe("prose measure", () => {
  test("project prose is capped at the 68ch measure", async ({ page }) => {
    await gotoRoute(page, ROUTES.project);
    const result = await page.locator(".prose").evaluate((prose) => {
      const computed = getComputedStyle(prose);
      const probe = document.createElement("span");
      probe.style.position = "absolute";
      probe.style.visibility = "hidden";
      probe.style.whiteSpace = "nowrap";
      probe.style.font = computed.font;
      probe.style.width = "68ch";
      prose.appendChild(probe);
      const measured = probe.getBoundingClientRect().width;
      probe.remove();
      return {
        maxWidth: computed.maxWidth,
        measured,
        width: prose.getBoundingClientRect().width,
      };
    });

    if (result.maxWidth.endsWith("ch")) {
      expect(parseFloat(result.maxWidth), "prose max-width token").toBe(68);
    } else {
      expect(
        Math.abs(parseFloat(result.maxWidth) - result.measured),
        `prose max-width ${result.maxWidth} vs measured 68ch ${result.measured}px`,
      ).toBeLessThanOrEqual(3);
    }
    expect(result.width).toBeLessThanOrEqual(result.measured + 3);
  });
});
