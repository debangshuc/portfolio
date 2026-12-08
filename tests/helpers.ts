import { expect, type APIRequestContext, type Page } from "@playwright/test";
import { gzipSync } from "node:zlib";
import fs from "node:fs";
import path from "node:path";

export const ORIGIN = "https://debangshuc.github.io";
export const LOCAL_ORIGIN = "http://127.0.0.1:4321";

export function normalize(value: string | null | undefined): string {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

export function countWords(value: string): number {
  return normalize(value)
    .split(" ")
    .filter((word) => word.length > 0).length;
}

/** Route path (e.g. /portfolio/projects/) -> file under dist/. */
export function distFileForRoute(route: string): string {
  const clean = route.replace(/^\/portfolio\/?/, "").replace(/\/$/, "");
  if (clean === "") return path.join("dist", "index.html");
  if (clean === "404.html") return path.join("dist", "404.html");
  if (/\.[a-z0-9]+$/i.test(clean)) return path.join("dist", clean);
  return path.join("dist", clean, "index.html");
}

export function readDist(route: string): string {
  return fs.readFileSync(distFileForRoute(route), "utf8");
}

export function readDistRaw(route: string): Buffer {
  return fs.readFileSync(distFileForRoute(route));
}

export function gzipSize(buffer: Buffer | string): number {
  return gzipSync(Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer)).length;
}

export function walkFiles(root: string, predicate?: (file: string) => boolean): string[] {
  const out: string[] = [];
  if (!fs.existsSync(root)) return out;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const absolute = path.join(root, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(absolute, predicate));
    else if (!predicate || predicate(absolute)) out.push(absolute);
  }
  return out;
}

/** Absolute URL for a path that already includes /portfolio/. */
export function absolute(pathname: string): string {
  return `${ORIGIN}${pathname}`;
}

export async function expectStatus(
  request: APIRequestContext,
  route: string,
  status: number,
): Promise<void> {
  const response = await request.get(route);
  expect(
    response.status(),
    `${route} expected HTTP ${status}, got ${response.status()}`,
  ).toBe(status);
}

export async function gotoRoute(page: Page, route: string): Promise<void> {
  const response = await page.goto(route, { waitUntil: "load" });
  expect(response, `No response for ${route}`).not.toBeNull();
  // Firefox may revalidate cached HTML and return 304; the document is still valid.
  expect([200, 304], `${route} did not return a successful document`).toContain(
    response!.status(),
  );
}

export async function metaContent(page: Page, selector: string): Promise<string | null> {
  return page.locator(selector).first().getAttribute("content");
}

export async function getAxeSeriousViolations(page: Page, url: string) {
  // imported lazily so non-a11y specs do not pay the cost
  const { default: AxeBuilder } = await import("@axe-core/playwright");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  return results.violations
    .filter((violation) => violation.impact === "critical" || violation.impact === "serious")
    .map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      url,
      nodes: violation.nodes.map((node) => ({
        target: node.target.join(" "),
        summary: node.failureSummary,
      })),
    }));
}

export function internalPath(href: string): string | null {
  if (!href.startsWith("/portfolio/")) return null;
  const [withoutHash] = href.split("#");
  return withoutHash.split("?")[0];
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
