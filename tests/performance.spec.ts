import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { ROUTES } from "./fixtures/expected";
import { distFileForRoute, gzipSize, readDistRaw, walkFiles } from "./helpers";

const KB = 1024;

function distPathForAsset(href: string): string {
  const relative = href.replace(/^\/portfolio\//, "");
  return path.join("dist", relative);
}

function stylesheetHrefs(html: string): string[] {
  return [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map(
    (match) => match[1],
  );
}

test.describe("performance budgets and assets", () => {
  test("compressed JS is within the 10 KB budget", () => {
    const jsFiles = walkFiles("dist", (file) => file.endsWith(".js"));
    const total = jsFiles.reduce((sum, file) => sum + gzipSize(fs.readFileSync(file)), 0);
    expect(
      total,
      `compressed JS ${total} bytes across ${jsFiles.length} files`,
    ).toBeLessThanOrEqual(10 * KB);
  });

  test("self-hosted fonts stay within the 180 KB budget", () => {
    const fontFiles = walkFiles("dist", (file) => file.endsWith(".woff2"));
    expect(fontFiles.length, "no fonts found in dist").toBeGreaterThan(0);
    const total = fontFiles.reduce((sum, file) => sum + fs.statSync(file).size, 0);
    expect(total, `font payload ${total} bytes`).toBeLessThanOrEqual(180 * KB);
  });

  test("CSS per page stays within the 30 KB compressed budget", () => {
    const pages = [
      ROUTES.home,
      ROUTES.projects,
      ROUTES.project,
      ROUTES.log,
      ROUTES.notFoundFile,
    ];
    const results: string[] = [];
    for (const route of pages) {
      const html = fs.readFileSync(distFileForRoute(route), "utf8");
      const hrefs = stylesheetHrefs(html);
      const total = hrefs.reduce((sum, href) => {
        const file = distPathForAsset(href);
        return sum + gzipSize(fs.readFileSync(file));
      }, 0);
      results.push(`${route}: ${total}`);
      expect(total, `${route} compressed CSS`).toBeLessThanOrEqual(30 * KB);
    }
  });

  test("homepage HTML and initial payload stay within budget", () => {
    const htmlRaw = readDistRaw(ROUTES.home);
    const htmlGzip = gzipSize(htmlRaw);
    expect(htmlGzip, `homepage HTML compressed ${htmlGzip}`).toBeLessThanOrEqual(40 * KB);

    const html = htmlRaw.toString("utf8");
    const cssGzip = stylesheetHrefs(html).reduce(
      (sum, href) => sum + gzipSize(fs.readFileSync(distPathForAsset(href))),
      0,
    );
    const fontBytes = walkFiles("dist", (file) => file.endsWith(".woff2")).reduce(
      (sum, file) => sum + fs.statSync(file).size,
      0,
    );
    const initial = htmlGzip + cssGzip + fontBytes;
    expect(
      initial,
      `initial payload ${initial} bytes (HTML ${htmlGzip} + CSS ${cssGzip} + fonts ${fontBytes})`,
    ).toBeLessThanOrEqual(250 * KB);
  });

  test("no GIFs are shipped and every image is under 250 KB", () => {
    const gifs = walkFiles("dist", (file) => file.toLowerCase().endsWith(".gif"));
    expect(gifs, `GIF assets: ${gifs.join(", ")}`).toEqual([]);

    const images = walkFiles("dist", (file) =>
      /\.(?:png|jpe?g|webp|avif|gif)$/i.test(file),
    );
    const oversized = images
      .map((file) => ({ file, size: fs.statSync(file).size }))
      .filter(({ size }) => size > 250 * KB)
      .map(({ file, size }) => `${file} (${size} bytes)`);
    expect(oversized, `oversized images:\n${oversized.join("\n")}`).toEqual([]);
  });

  test("no source GIF or 3.2 MB animation is present in the repository assets", () => {
    const gifs = walkFiles("src", (file) => file.toLowerCase().endsWith(".gif"));
    expect(gifs, `GIF files under src/: ${gifs.join(", ")}`).toEqual([]);
  });

  test("no render-blocking third-party asset is used", () => {
    const html = readDistRaw(ROUTES.home).toString("utf8");
    const externalStyles = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/g)]
      .map((match) => match[0])
      .filter((tag) => /href="https?:/i.test(tag));
    expect(externalStyles, "external render-blocking stylesheets").toEqual([]);

    const scripts = [...html.matchAll(/<script([^>]*)>/g)].map((match) => match[1]);
    const blocking = scripts.filter(
      (attrs) => /src="https?:/i.test(attrs) && !/\basync\b/.test(attrs) && !/\bdefer\b/.test(attrs),
    );
    expect(blocking, `render-blocking third-party scripts: ${blocking.join(" | ")}`).toEqual(
      [],
    );
  });

  test("fonts are self-hosted and referenced under the base path", () => {
    const cssFiles = walkFiles("dist", (file) => file.endsWith(".css"));
    const remote: string[] = [];
    for (const file of cssFiles) {
      const css = fs.readFileSync(file, "utf8");
      for (const match of css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)) {
        const value = match[2].trim();
        if (/^https?:/i.test(value)) remote.push(`${file} -> ${value}`);
      }
    }
    expect(remote, `remote font URLs:\n${remote.join("\n")}`).toEqual([]);
  });
});
