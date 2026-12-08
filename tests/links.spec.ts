import { expect, test } from "@playwright/test";
import { ALL_HTML_ROUTES, ROUTES, SITE } from "./fixtures/expected";
import { internalPath, isExternal } from "./helpers";

interface LinkRecord {
  href: string;
  text: string;
  rel: string | null;
  target: string | null;
  route: string;
}

interface AssetRecord {
  value: string;
  kind: string;
  route: string;
}

function urlsFromSrcset(srcset: string): string[] {
  return srcset
    .split(",")
    .map((candidate) => candidate.trim().split(/\s+/)[0])
    .filter(Boolean);
}

test.describe("internal links and assets", () => {
  test("all internal links stay under /portfolio/, resolve, and anchors exist", async ({
    page,
    request,
  }) => {
    const internal = new Set<string>();
    const leaks: string[] = [];
    const brokenAnchors: string[] = [];

    for (const route of ALL_HTML_ROUTES) {
      const response = await page.goto(route);
      expect(response?.status(), `${route} status`).toBe(200);

      const links = await page.locator("a[href]").evaluateAll((anchors) =>
        anchors.map((anchor) => ({
          href: anchor.getAttribute("href") ?? "",
          raw: anchor.getAttribute("href") ?? "",
        })),
      );

      for (const { href } of links) {
        if (!href || href.trim() === "") {
          leaks.push(`${route} has an empty link href`);
          continue;
        }
        if (href.startsWith("#")) {
          const target = await page.$(href);
          if (!target) brokenAnchors.push(`${route} -> ${href}`);
          continue;
        }
        if (/^mailto:/i.test(href)) continue;
        if (/^https?:\/\//i.test(href)) {
          const url = new URL(href);
          if (url.origin === SITE.origin) {
            if (!url.pathname.startsWith("/portfolio/")) {
              leaks.push(`${route} absolute same-site link outside base: ${href}`);
            } else {
              internal.add(url.pathname);
            }
          }
          continue;
        }
        if (href.startsWith("/portfolio/")) {
          const pathname = internalPath(href);
          if (pathname) internal.add(pathname);
          continue;
        }
        leaks.push(`${route} root-relative or relative link: ${href}`);
      }
    }

    expect(brokenAnchors, `broken in-page anchors:\n${brokenAnchors.join("\n")}`).toEqual(
      [],
    );
    expect(leaks, `base-path leaks:\n${leaks.join("\n")}`).toEqual([]);

    const failures: string[] = [];
    for (const pathname of [...internal].sort()) {
      const response = await request.get(pathname, { maxRedirects: 0 });
      if (response.status() !== 200) {
        failures.push(`${pathname} -> ${response.status()}`);
      }
    }
    expect(failures, `broken internal links:\n${failures.join("\n")}`).toEqual([]);
  });

  test("every asset and stylesheet is base-aware and returns 200", async ({
    page,
    request,
  }) => {
    const assets = new Map<string, AssetRecord>();
    const leaks: string[] = [];

    for (const route of ALL_HTML_ROUTES) {
      await page.goto(route);
      const found = await page.evaluate(() => {
        const out: Array<{ value: string; kind: string }> = [];
        document.querySelectorAll("img[src]").forEach((el) => {
          out.push({ value: el.getAttribute("src") ?? "", kind: "img" });
        });
        document.querySelectorAll("img[srcset], source[srcset]").forEach((el) => {
          out.push({ value: el.getAttribute("srcset") ?? "", kind: "srcset" });
        });
        document.querySelectorAll('link[rel="stylesheet"][href]').forEach((el) => {
          out.push({ value: el.getAttribute("href") ?? "", kind: "stylesheet" });
        });
        document.querySelectorAll('link[rel="preload"][href]').forEach((el) => {
          out.push({ value: el.getAttribute("href") ?? "", kind: "preload" });
        });
        document.querySelectorAll("script[src]").forEach((el) => {
          out.push({ value: el.getAttribute("src") ?? "", kind: "script" });
        });
        document.querySelectorAll("video[poster]").forEach((el) => {
          out.push({ value: el.getAttribute("poster") ?? "", kind: "poster" });
        });
        return out;
      });

      for (const item of found) {
        const values =
          item.kind === "srcset" ? urlsFromSrcset(item.value) : [item.value];
        for (const value of values) {
          if (isExternal(value)) continue;
          if (!value.startsWith("/portfolio/")) {
            leaks.push(`${route} ${item.kind} outside base: ${value}`);
            continue;
          }
          assets.set(value, { value, kind: item.kind, route });
        }
      }
    }

    expect(leaks, `non-base asset URLs:\n${leaks.join("\n")}`).toEqual([]);

    const failures: string[] = [];
    for (const asset of assets.values()) {
      const response = await request.get(asset.value, { maxRedirects: 0 });
      if (response.status() !== 200) {
        failures.push(`${asset.kind} ${asset.value} on ${asset.route} -> ${response.status()}`);
      }
    }
    expect(failures, `broken assets:\n${failures.join("\n")}`).toEqual([]);
  });

  test("CSS url() references stay under the base path", async ({ page, request }) => {
    const stylesheets = new Set<string>();
    for (const route of ALL_HTML_ROUTES) {
      await page.goto(route);
      const hrefs = await page
        .locator('link[rel="stylesheet"][href]')
        .evaluateAll((links) =>
          links.map((link) => link.getAttribute("href") ?? ""),
        );
      for (const href of hrefs) if (href) stylesheets.add(href);
    }

    const leaks: string[] = [];
    for (const href of stylesheets) {
      const response = await request.get(href);
      const css = await response.text();
      for (const match of css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)) {
        const value = match[2].trim();
        if (value.startsWith("data:") || value.startsWith("#")) continue;
        if (!value.startsWith("/portfolio/")) {
          leaks.push(`${href} -> url(${value})`);
        }
      }
    }
    expect(leaks, `CSS URLs outside the base path:\n${leaks.join("\n")}`).toEqual([]);
  });

  test("external links open in a new tab with noopener noreferrer and a notice", async ({
    page,
  }) => {
    const records: LinkRecord[] = [];
    for (const route of ALL_HTML_ROUTES) {
      await page.goto(route);
      const links = await page.locator("a[href]").evaluateAll((anchors) =>
        anchors.map((anchor) => ({
          href: anchor.getAttribute("href") ?? "",
          text: anchor.textContent?.replace(/\s+/g, " ").trim() ?? "",
          rel: anchor.getAttribute("rel"),
          target: anchor.getAttribute("target"),
        })),
      );
      for (const link of links) {
        records.push({ ...link, route });
      }
    }

    const external = records.filter(
      (link) => isExternal(link.href) && new URL(link.href).origin !== SITE.origin,
    );
    expect(external.length, "expected external links on the site").toBeGreaterThan(0);

    const problems: string[] = [];
    for (const link of external) {
      const rel = (link.rel ?? "").toLowerCase();
      if (!rel.includes("noopener") || !rel.includes("noreferrer")) {
        problems.push(`${link.route} ${link.href} rel="${link.rel}"`);
      }
      if ((link.target ?? "").toLowerCase() !== "_blank") {
        problems.push(`${link.route} ${link.href} target="${link.target}"`);
      }
      if (!link.text.toLowerCase().includes("opens in a new tab")) {
        problems.push(`${link.route} ${link.href} lacks a new-tab notice`);
      }
    }
    expect(problems, `external link problems:\n${problems.join("\n")}`).toEqual([]);
  });

  test("no same-site absolute anchor escapes the base path", async ({ page }) => {
    for (const route of ALL_HTML_ROUTES) {
      await page.goto(route);
      const offenders = await page.locator(`a[href^="${SITE.origin}"]`).evaluateAll(
        (anchors, origin) =>
          anchors
            .map((anchor) => anchor.getAttribute("href") ?? "")
            .filter((href) => !href.startsWith(`${origin}/portfolio/`)),
        SITE.origin,
      );
      expect(offenders, `${route} has non-base absolute links`).toEqual([]);
    }
  });

  test("the 404 recovery links point at home, projects and log", async ({ page }) => {
    await page.goto(ROUTES.notFoundFile);
    const nav = page.locator('nav[aria-label="Recovery"]');
    await expect(nav).toHaveCount(1);
    const hrefs = await nav.locator("a").evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")),
    );
    expect(hrefs).toEqual([
      "/portfolio/",
      "/portfolio/projects/",
      "/portfolio/log/",
    ]);
  });
});
