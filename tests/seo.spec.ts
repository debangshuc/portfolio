import { expect, test } from "@playwright/test";
import { ALL_HTML_ROUTES, ROUTES, SITE } from "./fixtures/expected";
import { gotoRoute, normalize } from "./helpers";

const EXPECTED_CANONICAL: Record<string, string> = {
  [ROUTES.home]: `${SITE.origin}/portfolio/`,
  [ROUTES.projects]: `${SITE.origin}/portfolio/projects/`,
  [ROUTES.project]: `${SITE.origin}/portfolio/projects/particle-simulation/`,
  [ROUTES.log]: `${SITE.origin}/portfolio/log/`,
  [ROUTES.notFoundFile]: `${SITE.origin}/portfolio/404.html`,
};

interface PageMeta {
  route: string;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  og: Record<string, string>;
  twitter: Record<string, string>;
}

async function readMeta(page: import("@playwright/test").Page, route: string): Promise<PageMeta> {
  await gotoRoute(page, route);
  return {
    route,
    title: normalize(await page.title()),
    description: (await page.locator('meta[name="description"]').getAttribute("content")) ?? "",
    canonical: (await page.locator('link[rel="canonical"]').getAttribute("href")) ?? "",
    robots: (await page.locator('meta[name="robots"]').getAttribute("content")) ?? "",
    og: await page.locator('meta[property^="og:"]').evaluateAll((elements) => {
      const out: Record<string, string> = {};
      for (const element of elements) {
        const key = element.getAttribute("property");
        if (key) out[key] = element.getAttribute("content") ?? "";
      }
      return out;
    }),
    twitter: await page.locator('meta[name^="twitter:"]').evaluateAll((elements) => {
      const out: Record<string, string> = {};
      for (const element of elements) {
        const key = element.getAttribute("name");
        if (key) out[key] = element.getAttribute("content") ?? "";
      }
      return out;
    }),
  };
}

test.describe("metadata", () => {
  test("titles are present and unique", async ({ page }) => {
    const titles = new Map<string, string>();
    const duplicates: string[] = [];
    for (const route of ALL_HTML_ROUTES) {
      await gotoRoute(page, route);
      const title = normalize(await page.title());
      expect(title.length, `${route} has an empty title`).toBeGreaterThan(0);
      if (titles.has(title)) {
        duplicates.push(`${route} and ${titles.get(title)} both use "${title}"`);
      }
      titles.set(title, route);
    }
    expect(duplicates, `duplicate titles:\n${duplicates.join("\n")}`).toEqual([]);
  });

  test("descriptions are present, unique and 120-155 characters (CS-AC-08)", async ({
    page,
  }) => {
    const descriptions = new Map<string, string>();
    const duplicates: string[] = [];
    const wrongLength: string[] = [];

    for (const route of ALL_HTML_ROUTES) {
      const meta = await readMeta(page, route);
      expect(meta.description.length, `${route} has an empty description`).toBeGreaterThan(0);
      if (descriptions.has(meta.description)) {
        duplicates.push(
          `${route} and ${descriptions.get(meta.description)} share a description`,
        );
      }
      descriptions.set(meta.description, route);
      if (meta.description.length < 120 || meta.description.length > 155) {
        wrongLength.push(
          `${route}: ${meta.description.length} characters — "${meta.description}"`,
        );
      }
    }

    expect(duplicates, `duplicate descriptions:\n${duplicates.join("\n")}`).toEqual([]);
    expect(
      wrongLength,
      `descriptions outside 120-155 characters:\n${wrongLength.join("\n")}`,
    ).toEqual([]);
  });

  test("canonical, Open Graph and Twitter metadata are absolute and correct", async ({
    page,
  }) => {
    const problems: string[] = [];
    for (const route of ALL_HTML_ROUTES) {
      const meta = await readMeta(page, route);
      const expected = EXPECTED_CANONICAL[route];
      if (meta.canonical !== expected) {
        problems.push(`${route} canonical ${meta.canonical} != ${expected}`);
      }
      if (meta.og["og:title"] !== meta.title) {
        problems.push(`${route} og:title does not match title`);
      }
      if (meta.og["og:description"] !== meta.description) {
        problems.push(`${route} og:description does not match description`);
      }
      if (meta.og["og:url"] !== expected) {
        problems.push(`${route} og:url ${meta.og["og:url"]} != ${expected}`);
      }
      if (meta.og["og:site_name"] !== SITE.name) {
        problems.push(`${route} og:site_name ${meta.og["og:site_name"]}`);
      }
      if (!meta.og["og:type"]) problems.push(`${route} missing og:type`);
      if (!meta.og["og:locale"]) problems.push(`${route} missing og:locale`);
      if (!meta.twitter["twitter:card"]) problems.push(`${route} missing twitter:card`);
      if (meta.twitter["twitter:title"] !== meta.title) {
        problems.push(`${route} twitter:title does not match title`);
      }
      if (meta.twitter["twitter:description"] !== meta.description) {
        problems.push(`${route} twitter:description does not match description`);
      }
      for (const [key, value] of Object.entries(meta.og)) {
        if (key === "og:image" && value && !/^https?:\/\//.test(value)) {
          problems.push(`${route} og:image is not absolute: ${value}`);
        }
      }
    }
    expect(problems, `metadata problems:\n${problems.join("\n")}`).toEqual([]);
  });

  test("only the 404 is noindex", async ({ page }) => {
    for (const route of ALL_HTML_ROUTES) {
      await gotoRoute(page, route);
      const robots = (await page.locator('meta[name="robots"]').getAttribute("content")) ?? "";
      if (route === ROUTES.notFoundFile) {
        expect(robots, "404 robots").toMatch(/noindex/i);
      } else {
        expect(robots, `${route} robots`).toMatch(/index/i);
        expect(robots, `${route} robots`).not.toMatch(/noindex/i);
      }
    }
  });

  test("the document language is en-GB and the viewport is responsive", async ({ page }) => {
    for (const route of ALL_HTML_ROUTES) {
      await gotoRoute(page, route);
      await expect(page.locator("html")).toHaveAttribute("lang", "en-GB");
      await expect(page.locator('meta[name="viewport"]')).toHaveAttribute(
        "content",
        /width=device-width/,
      );
    }
  });

  test("the homepage emits Person JSON-LD with absolute URLs (TS-AC-10)", async ({ page }) => {
    await gotoRoute(page, ROUTES.home);
    const scripts = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((elements) => elements.map((element) => element.textContent ?? ""));
    expect(
      scripts.length,
      `homepage JSON-LD script count (expected at least 1, got ${scripts.length})`,
    ).toBeGreaterThan(0);

    const parsed = scripts.map((script) => JSON.parse(script) as Record<string, unknown>);
    const flatten = (value: unknown): Record<string, unknown>[] => {
      if (Array.isArray(value)) return value.flatMap(flatten);
      if (value && typeof value === "object") {
        const record = value as Record<string, unknown>;
        if (Array.isArray(record["@graph"])) return record["@graph"].flatMap(flatten);
        return [record];
      }
      return [];
    };
    const nodes = parsed.flatMap(flatten);
    const person = nodes.find((node) => node["@type"] === "Person");
    expect(person, "homepage Person JSON-LD node").toBeTruthy();
    expect(person!["name"]).toBe(SITE.name);
    expect(String(person!["jobTitle"] ?? "")).toMatch(/Computer Science Engineering/i);
    expect(String(person!["url"])).toBe(`${SITE.origin}/portfolio/`);
    const sameAs = person!["sameAs"] as string[];
    expect(sameAs, "Person sameAs").toEqual(
      expect.arrayContaining([SITE.github, SITE.linkedin]),
    );
    expect(Array.isArray(person!["knowsAbout"]), "Person knowsAbout").toBe(true);
  });
});

test.describe("feeds", () => {
  test("RSS is a valid empty feed under the base path", async ({ request }) => {
    const response = await request.get(ROUTES.rss);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"] ?? "").toMatch(/xml/);
    const xml = await response.text();

    expect(xml, "RSS root element").toContain('<rss version="2.0">');
    expect(xml, "RSS channel").toContain("<channel>");
    expect(xml).not.toContain("<item>");
    expect(xml, "RSS language").toContain("<language>en-GB</language>");
    const channelLink = xml.match(/<link>([^<]+)<\/link>/)?.[1] ?? "";
    expect(channelLink).toBe(`${SITE.origin}/portfolio/`);
  });

  test("robots.txt points at the absolute sitemap URL", async ({ request }) => {
    const response = await request.get(ROUTES.robots);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"] ?? "").toMatch(/text\/plain/);
    const body = await response.text();
    expect(body).toContain("User-agent: *");
    expect(body).toContain("Allow: /");
    expect(body).toContain(
      `Sitemap: ${SITE.origin}/portfolio/sitemap-index.xml`,
    );
  });

  test("the sitemap index and child list only public routes", async ({ request }) => {
    const indexResponse = await request.get(ROUTES.sitemap);
    expect(indexResponse.status()).toBe(200);
    const indexXml = await indexResponse.text();
    const indexLocs = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => match[1],
    );
    expect(indexLocs).toEqual([`${SITE.origin}/portfolio/sitemap-0.xml`]);

    const childResponse = await request.get(ROUTES.sitemapChild);
    expect(childResponse.status()).toBe(200);
    const childXml = await childResponse.text();
    const locs = [...childXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => match[1],
    );

    const expected = [
      `${SITE.origin}/portfolio/`,
      `${SITE.origin}/portfolio/log/`,
      `${SITE.origin}/portfolio/projects/`,
      `${SITE.origin}/portfolio/projects/particle-simulation/`,
    ];
    expect([...locs].sort()).toEqual([...expected].sort());

    for (const loc of locs) {
      expect(loc.startsWith(`${SITE.origin}/portfolio/`), `${loc} is outside the base`).toBe(
        true,
      );
      expect(loc, "sitemap must not include the 404").not.toContain("/404");
      expect(loc, "sitemap must not include a log post").not.toMatch(/\/log\/[^/]+\//);
    }
  });
});
