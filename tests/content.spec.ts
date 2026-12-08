import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import {
  CURRENTLY,
  HERO,
  PROJECT,
  CONTRIBUTIONS,
  SKILL_GROUPS,
  FORBIDDEN_SKILL_TERMS,
  BANNED_PHRASES,
  ROUTES,
  PAGE_ROUTES,
  SITE,
} from "./fixtures/expected";
import { gotoRoute, normalize, countWords } from "./helpers";

test.describe("homepage identity and Currently", () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, ROUTES.home);
  });

  test("the name is the single h1 and the role is stated", async ({ page }) => {
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(SITE.name);
    await expect(page.locator(".hero__eyebrow")).toContainText(HERO.eyebrow);
  });

  test("the hero focus and objective are the approved copy", async ({ page }) => {
    await expect(page.locator(".hero__focus")).toHaveText(HERO.focus);
    await expect(page.locator(".hero__objective")).toHaveText(HERO.objective);
  });

  test("Currently shows exactly the three supplied items, each under 90 characters", async ({
    page,
  }) => {
    const items = page.locator(".currently__item");
    await expect(items).toHaveCount(3);
    for (let index = 0; index < CURRENTLY.length; index += 1) {
      const expected = CURRENTLY[index];
      await expect(items.nth(index).locator("dt")).toHaveText(expected.label);
      await expect(items.nth(index).locator("dd")).toHaveText(expected.value);
      expect(
        expected.value.length,
        `Currently item "${expected.label}" exceeds 90 characters`,
      ).toBeLessThanOrEqual(90);
    }
  });

  test("no résumé link or PDF is exposed", async ({ page }) => {
    const resumeLinks = page.locator(
      'a[href*="resume" i], a[href*="résumé" i], a[href$=".pdf" i]',
    );
    await expect(resumeLinks).toHaveCount(0);
    const body = normalize(await page.locator("body").innerText()).toLowerCase();
    expect(body, "body copy mentions a résumé").not.toMatch(/r[ée]sum[ée]/);
  });

  test("no banned marketing language is present", async ({ page }) => {
    const body = normalize(await page.locator("body").innerText()).toLowerCase();
    const hits = BANNED_PHRASES.filter((phrase) => {
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`\\b${escaped}\\b`, "i").test(body);
    });
    expect(hits, `banned phrases found: ${hits.join(", ")}`).toEqual([]);
    expect(body, "exclamation marks are banned").not.toContain("!");
  });
});

test.describe("project content", () => {
  test.beforeEach(async ({ page }) => {
    await gotoRoute(page, ROUTES.project);
  });

  test("project metadata shows the approved status, stack and repository", async ({
    page,
  }) => {
    await expect(page.locator("h1")).toHaveText(PROJECT.title);

    const meta = await page.locator(".project-meta").evaluate((dl) => {
      const out: Record<string, string> = {};
      for (const row of Array.from(dl.querySelectorAll(":scope > div"))) {
        const key = row.querySelector("dt")?.textContent?.trim() ?? "";
        const value = row.querySelector("dd")?.textContent?.replace(/\s+/g, " ").trim() ?? "";
        out[key] = value;
      }
      return out;
    });

    expect(meta.Status, "project status").toBe(PROJECT.status);
    for (const tech of PROJECT.stack) {
      expect(meta.Stack, `stack should include ${tech}`).toContain(tech);
    }
    expect(meta.Updated, "updated date should be shown").toMatch(/\d{2} [A-Z][a-z]{2} \d{4}/);

    const repo = page.locator('.project-meta a[href*="particle-simulation"]');
    await expect(repo).toHaveAttribute("href", PROJECT.repoUrl);
    await expect(repo).toHaveAttribute("rel", /noopener/);
    await expect(repo).toHaveAttribute("rel", /noreferrer/);
  });

  test("the case study uses the five approved H2s in order", async ({ page }) => {
    const headings = await page.locator(".prose h2").allInnerTexts();
    expect(headings.map(normalize)).toEqual([...PROJECT.headings]);
  });

  test("the case-study body is 250-400 words excluding headings, captions and code", async ({
    page,
  }) => {
    const words = await page.locator(".prose").evaluate((prose) => {
      const clone = prose.cloneNode(true) as HTMLElement;
      clone
        .querySelectorAll("h1, h2, h3, h4, h5, h6, figure, figcaption, pre, code, script, style")
        .forEach((node) => node.remove());
      const text = (clone.textContent ?? "").replace(/\s+/g, " ").trim();
      return text.length === 0 ? 0 : text.split(" ").filter(Boolean).length;
    });
    expect(words, `case-study body word count (got ${words})`).toBeGreaterThanOrEqual(250);
    expect(words, `case-study body word count (got ${words})`).toBeLessThanOrEqual(400);
  });

  test("both figures render with meaningful alt text and captions", async ({ page }) => {
    const figures = page.locator(".prose figure");
    await expect(figures).toHaveCount(2);
    for (let index = 0; index < 2; index += 1) {
      const figure = figures.nth(index);
      const image = figure.locator("img");
      await expect(image).toHaveCount(1);
      const alt = await image.getAttribute("alt");
      expect((alt ?? "").length, `figure ${index + 1} alt text`).toBeGreaterThan(20);
      await expect(figure.locator("figcaption")).toContainText(
        `Fig. 0${index + 1}`,
      );
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(
          () => image.evaluate((img: HTMLImageElement) => img.naturalWidth),
          { timeout: 10_000 },
        )
        .toBeGreaterThan(0);
    }
  });
});

test.describe("open-source contributions", () => {
  test("five exact PRs with merged dates and statuses are listed in order", async ({
    page,
  }) => {
    await gotoRoute(page, ROUTES.home);

    const entries = page.locator(".contribution");
    await expect(entries).toHaveCount(CONTRIBUTIONS.length);

    for (let index = 0; index < CONTRIBUTIONS.length; index += 1) {
      const expected = CONTRIBUTIONS[index];
      const entry = entries.nth(index);
      const title = normalize(
        await entry.locator(".contribution__title > span").first().innerText(),
      );
      expect(title, `contribution ${index + 1} title`).toBe(expected.title);

      const link = entry.locator("a.contribution__title");
      await expect(link).toHaveAttribute("href", expected.url);
      await expect(link).toHaveAttribute("rel", /noopener/);
      await expect(link).toHaveAttribute("rel", /noreferrer/);

      await expect(entry.locator("time")).toHaveAttribute("datetime", expected.date);
      await expect(entry.locator("time")).toHaveText(expected.dateText);
      await expect(entry.locator(".contribution__status")).toContainText("Merged");

      await expect(entry.locator(".contribution__source")).toContainText(
        "dolthub/dumbodb",
      );
    }
  });
});

test.describe("skills", () => {
  test("four approved groups, no collision/graphics skills and no skill bars", async ({
    page,
  }) => {
    await gotoRoute(page, ROUTES.home);

    const section = page.locator("#skills");
    await expect(section).toHaveCount(1);

    const labels = (
      await section
        .locator(".skills__group dt")
        .evaluateAll((elements) => elements.map((element) => element.textContent ?? ""))
    ).map(normalize);
    expect(labels.slice(0, 4), "four skill groups").toEqual([...SKILL_GROUPS]);
    expect(labels).toContain("Currently learning");

    const text = normalize(await section.innerText());
    const hits = FORBIDDEN_SKILL_TERMS.filter((term) =>
      new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(
        text,
      ),
    );
    expect(hits, `forbidden skill terms found: ${hits.join(", ")}`).toEqual([]);

    await expect(section.locator("progress, meter, [role='progressbar']")).toHaveCount(0);
    expect(await section.locator('[class*="skill-bar"], [class*="terminal"]').count()).toBe(
      0,
    );
  });
});

test.describe("About and Contact", () => {
  test("About copy is 120-200 words, general, and factual", async ({ page }) => {
    await gotoRoute(page, ROUTES.home);
    const aboutSection = page.locator("#about");
    const text = await aboutSection.locator(".about__prose").innerText();
    const words = countWords(text);
    expect(words, `About word count (got ${words})`).toBeGreaterThanOrEqual(120);
    expect(words, `About word count (got ${words})`).toBeLessThanOrEqual(200);

    expect(text).toMatch(/Computer Science Engineering student/i);
    expect(text).toMatch(/systems programming/i);
    expect(text).toMatch(/low-level software/i);
    expect(text).toMatch(/software engineering internship/i);
    expect(text).toMatch(/backend/i);
    expect(text).toMatch(/web/i);
    expect(text).toMatch(/systems/i);

    expect(text, "About must not state a graduation year").not.toMatch(/\b20\d{2}\b/);
    expect(text, "About must not mention a graduation date").not.toMatch(/graduat/i);
    for (const forbidden of [
      "DumboDB",
      "Particle Simulation",
      "Raylib",
      "collision detection",
      "open source",
      "open-source",
      "contribution",
    ]) {
      expect(text.toLowerCase(), `About mentions ${forbidden}`).not.toContain(
        forbidden.toLowerCase(),
      );
    }
    expect(text, "About must not frame the profile around projects").not.toMatch(
      /\bprojects?\b/i,
    );

    const facts = (
      await page
        .locator("#about .facts dt")
        .evaluateAll((elements) => elements.map((element) => element.textContent ?? ""))
    ).map(normalize);
    expect(facts).toEqual(["Education", "Focus", "Currently learning"]);

    const values = (
      await page
        .locator("#about .facts dd")
        .evaluateAll((elements) => elements.map((element) => element.textContent ?? ""))
    ).map(normalize);
    expect(values).toEqual([
      "B.Tech Computer Science & Engineering",
      "Systems programming and low-level software",
      "Operating systems and Linux",
    ]);
  });

  test("Contact exposes the exact mailto and external profile links", async ({ page }) => {
    await gotoRoute(page, ROUTES.home);
    const email = page.locator(".contact__email");
    await expect(email).toHaveAttribute("href", `mailto:${SITE.email}`);
    await expect(email).toHaveText(SITE.email);

    await expect(page.locator(`a[href="${SITE.github}"]`).first()).toBeVisible();
    await expect(page.locator(`a[href="${SITE.linkedin}"]`).first()).toBeVisible();
  });
});

test.describe("empty log and no fabricated posts", () => {
  test("the log shows the honest empty state and no entries", async ({ page }) => {
    await gotoRoute(page, ROUTES.log);
    await expect(page.locator("h1")).toHaveText("Engineering log");
    await expect(page.locator(".empty-state")).toHaveCount(1);
    await expect(page.locator(".empty-state")).toContainText("No posts yet.");
    await expect(
      page.locator("article, .log-entry, .post-entry, ol.log-list li"),
    ).toHaveCount(0);
    await expect(page.locator(".empty-state")).toContainText(
      "Notes will appear here",
    );
  });

  test("the homepage hides the log section and RSS link when there are no posts", async ({
    page,
  }) => {
    await gotoRoute(page, ROUTES.home);
    await expect(page.locator("#log")).toHaveCount(0);
    await expect(page.locator('a[href$="/rss.xml"]')).toHaveCount(0);
  });

  test("no log post directories, links or mappings exist in the build", async ({
    page,
  }) => {
    const logDir = path.join("dist", "log");
    const entries = fs.readdirSync(logDir, { withFileTypes: true });
    const extra = entries
      .filter((entry) => !(entry.isFile() && entry.name === "index.html"))
      .map((entry) => entry.name);
    expect(extra, `unexpected log entries: ${extra.join(", ")}`).toEqual([]);

    for (const route of PAGE_ROUTES) {
      await gotoRoute(page, route);
      const postLinks = await page
        .locator('a[href*="/portfolio/log/"]:not([href="/portfolio/log/"])')
        .count();
      expect(postLinks, `${route} links to a log post`).toBe(0);
    }
  });
});

test.describe("content hygiene", () => {
  test("no TODO markers remain on any page", async ({ page }) => {
    for (const route of PAGE_ROUTES) {
      await gotoRoute(page, route);
      const html = await page.content();
      expect(html, `${route} contains a [[TODO marker`).not.toContain("[[TODO");
    }
  });

  test("the sitemap does not advertise a draft or log post", async ({ request }) => {
    const response = await request.get(ROUTES.sitemapChild);
    const xml = await response.text();
    expect(xml).not.toMatch(/\/portfolio\/log\/[^<]+/);
  });
});
