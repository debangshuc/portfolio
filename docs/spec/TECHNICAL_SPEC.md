# Technical Specification

**Product:** Debangshu Chakraborty portfolio
**Document version:** 1.0
**Status:** Draft for approval
**Date:** 08 December 2026
**Related documents:** [PRD.md](./PRD.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [UI_UX_SPEC.md](./UI_UX_SPEC.md), [COMPONENT_SPEC.md](./COMPONENT_SPEC.md), [CONTENT_SPEC.md](./CONTENT_SPEC.md), [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)

---

## 1. Architecture summary

The site is a **statically generated, content-driven website** built with Astro and deployed to GitHub Pages through GitHub Actions. It has no server, no database, no CMS, no authentication, and no client-side framework runtime.

```
Markdown / MDX content  +  site.ts data
                │
                ▼
        Astro build (Node, CI)
        ├─ Zod content validation
        ├─ Static HTML per route
        ├─ Scoped CSS + tokens
        ├─ Optimised images
        ├─ RSS, sitemap, robots
        └─ Hashed assets
                │
                ▼
        GitHub Actions artifact
                │
                ▼
        GitHub Pages (static hosting)
                │
                ▼
        Browser: HTML + CSS + ≤10 KB JS
```

### 1.1 Architectural principles

1. **Content is data, not markup.** Projects and log posts are Markdown/MDX files validated by a schema.
2. **Build-time over run-time.** All rendering, syntax highlighting, image optimisation, feed generation, and sitemap generation happen during the build.
3. **No client framework.** No React, Vue, Svelte, or hydration. Interactivity is limited to a native disclosure and optional analytics.
4. **One source of identity.** Name, role, links, current focus, skills, and contributions live in one typed data module.
5. **Base-path safety.** Every internal URL is generated through one helper so the site works at `/` and at `/portfolio/` without edits.
6. **Progressive enhancement.** Content, navigation, and contact work without JavaScript. JavaScript only improves the mobile menu and supplies analytics.
7. **Minimal dependency surface.** Astro plus official integrations. No component library, CSS framework, icon package, or animation library.
8. **References are principles, not templates.** Implementation follows the A-F synthesis in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) §13. No reference site's layout, copy, imagery, or code is reproduced.

---

## 2. Stack decision

### 2.1 Selected stack

| Layer | Choice | Version policy |
| --- | --- | --- |
| Site framework | Astro, static output | Current stable (5.x or later) pinned in `package.json` |
| Language | TypeScript, strict mode | Version bundled with Astro |
| Content | Markdown (`.md`) and MDX (`.mdx`) in content collections | Astro Content Layer API |
| Styling | Vanilla CSS with custom properties and scoped Astro styles | No framework |
| JavaScript | Minimal vanilla ES modules | No framework |
| Package manager | npm | Lockfile committed |
| Runtime for build | Node.js 22 LTS | `.nvmrc` and `engines` |
| Hosting | GitHub Pages | Repository subpath initially |
| CI/CD | GitHub Actions | Official Pages actions |
| Analytics | GoatCounter | Cookieless, production only |
| Images | Astro `<Image>` with Sharp | Build-time optimisation |
| Syntax highlighting | Shiki via Astro | Build-time, custom theme mapping |
| Feed | `@astrojs/rss` | Official integration |
| Sitemap | `@astrojs/sitemap` | Official integration |
| MDX | `@astrojs/mdx` | Official integration |

### 2.2 Why Astro

| Option | Assessment |
| --- | --- |
| **Astro (chosen)** | First-class Markdown/MDX collections, file-based routing, zero framework runtime, build-time image optimisation, small output, simple static deployment. Fits a content-heavy editorial site. |
| Plain HTML/CSS/JS | Maximum simplicity and longevity, but duplicates layout across routes and makes project/log lists manual. Content updates become error-prone. |
| Vite + React | Adds a runtime and a component model the site does not need. SEO and static route generation require extra setup. |
| Next.js static export | Capable, but heavier tooling, more configuration, and a larger dependency surface for a mostly static site. |
| Eleventy | Viable and lightweight, but image handling, MDX, and typed collections require more assembly. |

### 2.3 Dependency policy

Allowed dependencies:

- `astro`
- `@astrojs/mdx`
- `@astrojs/rss`
- `@astrojs/sitemap`
- `sharp` (transitive via Astro image service)
- `@astrojs/check` and `typescript` for validation
- `prettier` and `prettier-plugin-astro` (optional, development only)

Prohibited without an explicit decision record:

- UI frameworks and component libraries.
- CSS frameworks or utility-class systems.
- Icon libraries.
- Animation libraries.
- Client-side state managers.
- Analytics SDKs other than the chosen cookieless script.
- Font CDNs.
- CMS SDKs.

Every new dependency must justify its runtime or build cost in the PRD decision log.

---

## 3. Repository structure

```
portfolio/
├─ .github/
│  └─ workflows/
│     └─ deploy.yml
├─ docs/
│  └─ spec/
│     ├─ PRD.md
│     ├─ DESIGN_SYSTEM.md
│     ├─ UI_UX_SPEC.md
│     ├─ TECHNICAL_SPEC.md
│     ├─ COMPONENT_SPEC.md
│     ├─ CONTENT_SPEC.md
│     └─ IMPLEMENTATION_PLAN.md
├─ public/
│  ├─ favicon.svg
│  ├─ favicon.ico
│  ├─ apple-touch-icon.png
│  ├─ og-default.png
│  ├─ resume.pdf             # optional; not included in v1
│  ├─ fonts/
│  │  └─ licenses/
│  └─ CNAME                  # only after custom-domain migration
├─ src/
│  ├─ assets/
│  │  ├─ fonts/
│  │  │  ├─ space-grotesk-latin-var.woff2
│  │  │  ├─ inter-latin-var.woff2
│  │  │  ├─ ibm-plex-mono-400-latin.woff2
│  │  │  └─ ibm-plex-mono-500-latin.woff2
│  │  ├─ projects/
│  │  │  └─ <slug>/
│  │  │     ├─ architecture.svg
│  │  │     └─ screenshot.webp
│  │  └─ og/
│  ├─ components/
│  │  ├─ About.astro
│  │  ├─ ArrowLink.astro
│  │  ├─ BaseHead.astro
│  │  ├─ Breadcrumb.astro
│  │  ├─ Contact.astro
│  │  ├─ ContributionEntry.astro
│  │  ├─ Contributions.astro
│  │  ├─ Currently.astro
│  │  ├─ DateText.astro
│  │  ├─ EmptyState.astro
│  │  ├─ FactsList.astro
│  │  ├─ Figure.astro
│  │  ├─ Footer.astro
│  │  ├─ Header.astro
│  │  ├─ Hero.astro
│  │  ├─ HeroGrid.astro
│  │  ├─ Icon.astro
│  │  ├─ LogEntry.astro
│  │  ├─ LogList.astro
│  │  ├─ MetaList.astro
│  │  ├─ MobileMenu.astro
│  │  ├─ NavLinks.astro
│  │  ├─ PageHeader.astro
│  │  ├─ PostNav.astro
│  │  ├─ ProjectEntry.astro
│  │  ├─ ProjectList.astro
│  │  ├─ Prose.astro
│  │  ├─ Section.astro
│  │  ├─ SectionHeader.astro
│  │  ├─ Skills.astro
│  │  ├─ SkipLink.astro
│  │  ├─ StatusBadge.astro
│  │  ├─ TagList.astro
│  │  └─ TechList.astro
│  ├─ content/
│  │  ├─ projects/
│  │  │  └─ <slug>.mdx
│  │  └─ log/
│  │     └─ <slug>.md
│  ├─ data/
│  │  ├─ site.ts
│  │  ├─ about.ts
│  │  ├─ navigation.ts
│  │  └─ contributions.ts
│  ├─ layouts/
│  │  └─ BaseLayout.astro
│  ├─ lib/
│  │  ├─ dates.ts
│  │  ├─ paths.ts
│  │  ├─ reading-time.ts
│  │  └─ content.ts
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ 404.astro
│  │  ├─ projects/
│  │  │  ├─ index.astro
│  │  │  └─ [slug].astro
│  │  ├─ log/
│  │  │  ├─ index.astro
│  │  │  └─ [slug].astro
│  │  ├─ rss.xml.ts
│  │  └─ robots.txt.ts
│  ├─ styles/
│  │  ├─ tokens.css
│  │  ├─ reset.css
│  │  └─ global.css
│  ├─ types.ts
│  └─ content.config.ts
├─ astro.config.mjs
├─ package.json
├─ package-lock.json
├─ tsconfig.json
├─ .nvmrc
├─ .gitignore
└─ README.md
```

The exact component list may change during implementation, but the ownership boundaries must remain: pages compose, components render, `data/` holds identity, `content/` holds long-form content, `lib/` holds pure helpers.

---

## 4. Routing

### 4.1 Route table

| Route | Source | Output | Notes |
| --- | --- | --- | --- |
| `/` | `src/pages/index.astro` | `index.html` | Homepage |
| `/projects/` | `src/pages/projects/index.astro` | `projects/index.html` | Full list |
| `/projects/[slug]/` | `src/pages/projects/[slug].astro` | `projects/<slug>/index.html` | `getStaticPaths` from collection |
| `/log/` | `src/pages/log/index.astro` | `log/index.html` | Full list |
| `/log/[slug]/` | `src/pages/log/[slug].astro` | `log/<slug>/index.html` | `getStaticPaths` from collection |
| `/404.html` | `src/pages/404.astro` | `404.html` | GitHub Pages custom 404 |
| `/rss.xml` | `src/pages/rss.xml.ts` | `rss.xml` | Log feed |
| `/robots.txt` | `src/pages/robots.txt.ts` | `robots.txt` | Sitemap reference |
| `/sitemap-index.xml` | `@astrojs/sitemap` | Generated | Excludes 404 and drafts |
| `/og-default.png` | `public/` | Copied | Static social image |
| `/resume.pdf` | `public/` | Copied | Optional; not included in v1 |
| `/favicon.svg` | `public/` | Copied | Icon |

### 4.2 URL rules

- Trailing slash: always. `trailingSlash: 'always'` and `build.format: 'directory'`.
- Slugs: lowercase kebab-case, validated by schema. Required in frontmatter so URLs do not depend on filenames or loader behaviour.
- No dates in URLs. Dates belong in frontmatter; URLs stay stable if a post is republished.
- No query parameters for content.
- No client-side routes or hash-based routing.
- All internal hrefs end with `/` for pages or use an anchor.
- All internal URLs pass through `withBase()`.

### 4.3 Base path

The site must work at both `https://debangshuc.github.io/` and `https://debangshuc.github.io/portfolio/`.

- `site`: production origin, from `SITE_URL` environment variable.
- `base`: `/portfolio` in CI initially; `/` locally by default; `/` after custom-domain migration.
- `import.meta.env.BASE_URL` includes a trailing slash.
- A single helper resolves internal paths:

```ts
// Specification-level contract
withBase('/projects/')        // '/portfolio/projects/'
withBase('/#skills')          // '/portfolio/#skills'
withBase('#contact')          // '#contact' (pure anchors are not prefixed)
absoluteUrl('/projects/')     // 'https://debangshuc.github.io/portfolio/projects/'
```

Rules:

- Never hard-code a leading-slash URL in a component or page.
- Anchors (`#...`), `mailto:`, and external URLs bypass `withBase`.
- Root-path-plus-anchor URLs (`/#skills`) are prefixed like any other internal path.
- Public assets (`/og-default.png`, `/favicon.svg`, and `/resume.pdf` only if a résumé is added) use `withBase`.
- Fonts are imported from `src/assets/fonts` so Vite rewrites URLs correctly; they are not referenced through `public/`.
- Active navigation compares the current pathname with the base stripped, not raw string equality.

### 4.4 Drafts and visibility

- Records with `draft: true` are excluded from indexes, detail routes, RSS, sitemap, and prev/next navigation at build time.
- A draft must not produce a reachable HTML file.
- Project status is not the same as draft. An `in-progress` project is public content; a draft is unpublished work.
- Empty collections are valid builds; pages render empty states.

---

## 5. Content model

### 5.1 Project frontmatter schema

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `title` | string | Yes | 1-60 characters |
| `slug` | string | Yes | `^[a-z0-9]+(?:-[a-z0-9]+)*$`, unique |
| `summary` | string | Yes | 1-160 characters; used on cards and meta description fallback |
| `status` | enum | Yes | `in-progress`, `prototype`, `paused`, `shipped`, `archived` |
| `stack` | string[] | Yes | 1-6 items; each 1-24 characters |
| `repoUrl` | URL | No | Must be a valid absolute URL if present |
| `repoNote` | string | No | ≤80 characters; used when a repository is private or unavailable |
| `demoUrl` | URL | No | Optional live demo |
| `started` | string | No | `YYYY-MM` |
| `updated` | date | No | ISO date; used for "Updated" |
| `featured` | boolean | No | Default `false`; homepage priority |
| `order` | number | No | Default `99`; lower first |
| `cover` | image | No | Relative to the MDX file |
| `coverAlt` | string | Conditional | Required when `cover` is present; 1-160 characters |
| `draft` | boolean | No | Default `false` |

Body: MDX, 250-400 words, required `h2` sections as defined in [CONTENT_SPEC.md](./CONTENT_SPEC.md).

### 5.2 Log frontmatter schema

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `title` | string | Yes | 1-80 characters |
| `slug` | string | Yes | `^[a-z0-9]+(?:-[a-z0-9]+)*$`, unique |
| `description` | string | Yes | 1-160 characters |
| `publishedAt` | date | Yes | ISO date |
| `updatedAt` | date | No | ISO date |
| `tags` | string[] | No | 0-3 items; lowercase kebab-case, each ≤16 characters |
| `draft` | boolean | No | Default `false` |

Body: Markdown, recommended 400-800 words.

### 5.3 Schema enforcement

- Defined in `src/content.config.ts` with `defineCollection`, `glob` loader, and Zod.
- Build fails on missing required fields, invalid enums, duplicate slugs (route collision), invalid dates, or an image without alt text.
- No runtime validation is needed because there is no runtime content input.
- Schema changes require a migration note and a content audit.

### 5.4 Site data

`src/data/site.ts` is the single source of identity and UI copy that is not long-form.

```ts
interface SiteData {
  name: string;
  role: string;
  email: string;
  description: string;
  availability: string;
  links: {
    github: string;
    linkedin: string;
    resume?: string;     // optional public path; omitted in v1
    source?: string;
  };
  hero: {
    eyebrow: string;
    focus: string;
    objective: string;
    meta: {
      focus: string;
      studying: string;
      status: string;
    };
  };
  contact: {
    text: string;
  };
  currently: Array<{
    label: 'Building' | 'Learning' | 'Reading';
    value: string;
    href?: string;
  }>;
  skills: Array<{
    group: string;
    items: Array<{
      name: string;
      evidence?: { label: string; href: string; external?: boolean };
    }>;
  }>;
}
```

`src/data/about.ts`:

```ts
interface AboutData {
  paragraphs: string[];       // 2-3 paragraphs, 120-200 words
  facts: Array<{ label: string; value: string }>;
}
```

`src/data/navigation.ts` exports the five navigation items and their matching rules.

`src/data/contributions.ts`:

```ts
interface Contribution {
  project: string;
  type: 'PR' | 'ISSUE' | 'DOCS';
  title: string;
  url: string;
  date: string;              // ISO date
  status: 'Merged' | 'Open' | 'Closed';
}
```

The module exports an array. An empty array is valid and hides the Open source section.

### 5.5 Content access helpers

`src/lib/content.ts` provides typed functions:

- `getVisibleProjects()` — filters drafts, sorts by `featured` desc, `order` asc, `updated` desc.
- `getVisiblePosts()` — filters drafts, sorts by `publishedAt` desc.
- `getProjectNeighbours(slug)` — previous and next within the visible order.
- `getPostNeighbours(slug)` — previous and next by publication date.
- `getHomepageProjects(limit = 3)` — applies homepage selection rules.

Pages must not duplicate filtering or sorting logic.

---

## 6. Rendering and templates

### 6.1 Base layout

Every page uses `BaseLayout.astro`:

- `<html lang="en-GB">`.
- `<head>`: charset, viewport, title, description, canonical, Open Graph, Twitter card, theme colour, favicon, font preloads, RSS discovery, optional JSON-LD.
- `<body>`: skip link, header, `<main id="main" tabindex="-1">`, footer.
- Optional analytics script in production.
- No client-side hydration.

### 6.2 Homepage composition

The homepage queries visible projects and posts, computes section numbering from the sections that will render, and composes:

1. `Hero`
2. `Currently`
3. `Section` + `ProjectList`
4. `Section` + `LogList`
5. `Section` + `Skills`
6. `Section` + `Contributions` (conditional)
7. `Section` + `About`
8. `Section` + `Contact`

The page owns composition and numbering. Components do not decide whether sections exist.

### 6.3 Project pages

- `getStaticPaths` returns all non-draft projects.
- Page renders breadcrumb, title, summary, metadata, `<Content />`, and prev/next.
- Project MDX imports content components such as `Figure` from the `@components/` path alias. Relative imports across content directories are prohibited.
- The alias is configured once in `tsconfig.json` (`paths`) and in the Vite `resolve.alias` section of `astro.config.mjs`.
- The body is wrapped in `Prose`.
- Figure components handle image optimisation, captions, and alt text.
- Invalid or missing images fail the build rather than rendering a broken `<img>`.

### 6.4 Log pages

- `getStaticPaths` returns all non-draft posts.
- Reading time is computed from the rendered plain text or Markdown body at 200 words per minute, rounded up.
- Code highlighting is applied by Astro's Markdown pipeline with a custom Shiki theme mapped to site tokens.
- No client-side syntax highlighting.

### 6.5 RSS and sitemap

- RSS includes the 20 most recent published posts, full rendered content or description, absolute URLs, and a channel description. Feed validates as RSS 2.0.
- An empty log produces a valid empty feed. The RSS link is hidden in the UI until at least one post exists.
- Sitemap includes all index and detail routes, excludes `404.html` and drafts, and uses canonical URLs.
- `robots.txt` allows all crawling and references the absolute sitemap URL.
- RSS is discoverable via `<link rel="alternate" type="application/rss+xml">`.

### 6.6 404

- Built as `404.html` at the output root.
- GitHub Pages serves it for missing paths.
- All assets and links are base-path aware.
- `noindex` metadata.

---

## 7. Styling architecture

### 7.1 Layers

1. `tokens.css` — colour, type, spacing, radii, motion, layout tokens. No selectors.
2. `reset.css` — minimal modern reset: box sizing, margin reset, media defaults, focus preservation.
3. `global.css` — base element styles, font faces, selection, focus ring, link defaults, `.container`, `.prose`, `.visually-hidden`, skip link.
4. Component `<style>` blocks — scoped styles for layout and variants.

### 7.2 Rules

- No Tailwind or CSS-in-JS.
- No global utility framework. Only the small set of global helpers listed above.
- Component styles use scoped Astro styles and semantic class names.
- Colour values in components must reference tokens. Raw hex values are permitted only in `tokens.css` and the Shiki theme definition.
- Use logical properties (`padding-inline`, `margin-block`) for spacing.
- No `!important` except in the visually-hidden utility if necessary.
- Breakpoints use `min-width` and match [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) §5.4.
- Print styles are not required in v1; the résumé is deferred.

### 7.3 Font faces

- `@font-face` declarations live in `global.css`.
- Font files are imported from `src/assets/fonts` so Vite fingerprints them and rewrites URLs for the base path.
- Preload the display and body fonts in `BaseHead` using imported URLs.
- Mono fonts are not preloaded.
- `font-display: swap` for all faces.
- Licence files are copied to `public/fonts/licenses/`.

### 7.4 Hero grid

- Implemented in `HeroGrid.astro` with a pseudo-element or an absolutely positioned decorative element.
- No image asset.
- `aria-hidden="true"`, `pointer-events: none`.
- Masked with a CSS gradient so it fades before the next section.
- Static only.

---

## 8. JavaScript

### 8.1 Budget

| Script | Target | Hard limit |
| --- | --- | --- |
| Mobile menu enhancement | ≤0.8 KB compressed | 1.5 KB |
| GoatCounter analytics | ≤3 KB compressed | 4 KB |
| Total first-party JS | ≤1 KB compressed | 2 KB |
| Total JS including analytics | ≤4 KB compressed | 10 KB |

No framework runtime. No polyfills. No client-side router.

### 8.2 Mobile menu enhancement

A small module, loaded only on pages with a header:

- Closes the `<details>` menu when an internal link inside it is clicked.
- Closes on `Escape` and returns focus to the summary.
- Does nothing if the elements are absent.
- Uses event delegation and feature detection.
- Must not throw when JavaScript is disabled (it simply does not run).

The menu remains fully operable without JavaScript through native `<details>` semantics.

### 8.3 Analytics

- GoatCounter, loaded asynchronously in production only.
- Enabled only when `PUBLIC_GOATCOUNTER_SITE` is set.
- No first-party cookies or storage. GoatCounter is cookieless and does not build user profiles; confirm provider behaviour before launch.
- No custom events in v1.
- No consent banner, because no personal data or cookies are collected. This must be reviewed for the owner's jurisdiction before launch.
- If the script fails, content is unaffected.
- A footer line may state `No cookies · Aggregate analytics` when enabled.

**GoatCounter setup (site code supplied):**

GoatCounter provides aggregate page views and referrers without cookies or personal profiles. The site code is **`debangshu`**, so the script endpoint is:

```
https://debangshu.goatcounter.com/count
```

Dashboard: `https://debangshu.goatcounter.com/`.

The dashboard's "link domain" is currently set to the GitHub profile because the portfolio URL does not exist yet. Change it to `https://debangshuc.github.io/portfolio/` when the site is live. This field is for display/linking; GoatCounter records page paths, not the domain, so tracking does not depend on it. Page paths will include `/portfolio/...` on GitHub Pages.

Set `PUBLIC_GOATCOUNTER_SITE=debangshu` in the deployment environment. No API key or secret is required. Verify by loading the deployed site, confirming the analytics request in the network panel, and checking the dashboard; data can take a few seconds to appear. If the dashboard link domain is not updated, analytics still works, but the dashboard will be mislabeled.

### 8.4 Prohibited JavaScript

- Scroll listeners for animations or header hiding.
- IntersectionObserver reveals.
- Parallax, canvas backgrounds, cursor effects.
- Client-side search, filtering, or tag pages.
- Contact form handling.
- Theme toggles.
- Copy-to-clipboard buttons.
- Third-party embeds (YouTube, Twitter, CodePen) in content.

---

## 9. SEO and metadata

### 9.1 Titles

| Page | Pattern | Length target |
| --- | --- | --- |
| Home | `Debangshu Chakraborty — Computer Science undergraduate` | ≤60 characters |
| Projects index | `Projects — Debangshu Chakraborty` | ≤60 |
| Project | `<Project name> — Debangshu Chakraborty` | ≤60 |
| Log index | `Engineering log — Debangshu Chakraborty` | ≤60 |
| Log post | `<Post title> — Debangshu Chakraborty` | ≤60 |
| 404 | `Page not found — Debangshu Chakraborty` | ≤60 |

Titles longer than 60 characters are allowed only when truncation would remove meaning. They are not padded with keywords.

### 9.2 Descriptions

- Homepage: a single sentence describing study stage, systems focus, and internship objective. 120-155 characters.
- Project: the project summary, 120-160 characters.
- Log post: the post description, 120-160 characters.
- Every page has a unique description. No duplicated meta descriptions.

### 9.3 Social metadata

- Open Graph: `og:type`, `og:title`, `og:description`, `og:url`, `og:image`, `og:site_name`, `og:locale` (`en_GB`).
- Twitter: `summary_large_image`, title, description, image.
- One static `og-default.png`, 1200 × 630, dark background, name, role, and a restrained grid detail. No per-page generated images in v1.
- Article metadata (`article:published_time`, `article:modified_time`, `article:tag`) on log posts.
- Canonical URL on every page, absolute, with trailing slash.
- `robots` meta: `index, follow` by default; `noindex, nofollow` on 404 and drafts (drafts are not built).

### 9.4 Structured data

- Homepage: `Person` JSON-LD with `name`, `jobTitle`, `url`, `sameAs` (GitHub, LinkedIn), and `knowsAbout` limited to the stated interests. No `alumniOf` or credentials until confirmed.
- Log post: `BlogPosting` with `headline`, `datePublished`, `dateModified`, `author` (Person), `url`, and `description`.
- No aggregate ratings, review markup, or fake organization data.

### 9.5 Crawling

- `robots.txt` allows all user agents.
- Sitemap referenced absolutely.
- No `noindex` on index pages.
- RSS autodiscovery link.
- Internal links are crawlable `<a href>` elements, not JavaScript handlers.
- No redirect chains.

---

## 10. Performance

### 10.1 Budgets

| Metric | Target | Hard limit | Measurement |
| --- | --- | --- | --- |
| Lighthouse Performance (mobile) | 100 | ≥95 | Lighthouse |
| Lighthouse Accessibility | 100 | ≥95 | Lighthouse |
| Lighthouse Best Practices | 100 | ≥95 | Lighthouse |
| Lighthouse SEO | 100 | ≥95 | Lighthouse |
| LCP (mobile, throttled 4G) | <1.5 s | <2.0 s | Lighthouse/WebPageTest |
| CLS | <0.02 | <0.05 | Lighthouse |
| INP | <100 ms | <200 ms | Field/lab proxy |
| Total JS (compressed) | ≤4 KB | ≤10 KB | Build/network |
| Total fonts | ≤130 KB | ≤180 KB | Build/network |
| CSS (compressed, per page) | ≤20 KB | ≤30 KB | Build/network |
| HTML (compressed, homepage) | ≤20 KB | ≤40 KB | Build/network |
| CSS + fonts + HTML initial | ≤180 KB | ≤250 KB | Network |
| Third-party requests | 1 (analytics) | 1 | Network |
| Build time | <30 s | <60 s | CI |

### 10.2 Techniques

- Static HTML; no server rendering or hydration.
- No hero image; LCP is the hero name text.
- Font subsetting and two preloads.
- `font-display: swap`; fallback metrics checked to keep CLS low.
- Astro inlines small stylesheets; keep total CSS small.
- No CSS framework.
- Images below the fold are lazy-loaded with explicit dimensions and responsive `srcset`.
- SVG diagrams are preferred over raster screenshots for architecture.
- Screenshots are compressed WebP/AVIF at the largest displayed size ×2, capped at 250 KB each.
- No autoplay video, GIFs, or embedded players.
- Analytics deferred and ≤4 KB.
- Cache-friendly hashed assets. GitHub Pages cache headers are not configurable; document this limitation.
- No render-blocking third-party resources.

### 10.3 Measurement protocol

- Build production output, serve with `npm run preview` or a static server.
- Run Lighthouse mobile with simulated throttling, three times, and use the median.
- Test the deployed GitHub Pages URL, not only localhost.
- Check the homepage, one project page, one log post, and the 404.
- Record results in the launch checklist.
- Re-measure after adding images, analytics, or new components.

---

## 11. Accessibility

Target: **WCAG 2.2 AA**.

### 11.1 Requirements

- Semantic landmarks and heading order.
- Skip link that moves focus to `main`.
- Visible focus on every interactive element.
- Colour contrast per the design system.
- Status and links not conveyed by colour alone.
- Target sizes: 44 px preferred, 24 px minimum.
- 200% zoom and 320 px reflow without loss.
- Reduced-motion support.
- Alt text for meaningful images; decorative images hidden.
- Captions for figures.
- Code blocks that scroll are keyboard-focusable and labelled.
- Mobile menu works with keyboard and screen readers.
- No time limits, autoplay, or flashing.
- Language set to `en-GB`.
- Unique page titles.

### 11.2 Verification

- axe DevTools or axe CLI: zero critical/serious issues.
- Manual keyboard pass on every template.
- Screen reader smoke test: NVDA on Windows or VoiceOver on macOS/iOS.
- 200% browser zoom.
- 320 px viewport.
- `prefers-reduced-motion: reduce`.
- Windows High Contrast / forced-colours spot check.
- No-JS pass.

Accessibility is a release gate, not a post-launch task.

---

## 12. Browser support

| Browser | Supported versions |
| --- | --- |
| Chrome / Edge | Last two stable versions |
| Firefox | Last two stable versions |
| Safari (macOS) | 16.4+ |
| Safari (iOS) | 16.4+ |
| Chrome (Android) | Last two stable versions |
| Internet Explorer | Not supported |

- No polyfills for unsupported browsers.
- CSS relies on custom properties, grid, flexbox, `clamp()`, `:focus-visible`, and native `<details>`. All are supported in the target matrix.
- Progressive enhancements such as `text-wrap: balance` and `text-wrap: pretty` must degrade gracefully.
- Test at 320, 375, 768, 1024, 1440, and 1920 px.

---

## 13. Deployment

### 13.1 GitHub Pages setup

1. Create the repository (recommended name: `portfolio`).
2. Settings → Pages → Source: **GitHub Actions**.
3. Add the workflow at `.github/workflows/deploy.yml`.
4. Set repository variables:
   - `SITE_URL=https://debangshuc.github.io`
   - `BASE_PATH=/portfolio`
5. Push to `main`.
6. Verify the deployed URL, including a deep link and the 404.

### 13.2 Workflow behaviour

- Trigger: push to `main`; pull requests run build and checks but do not deploy.
- Node 22 with npm cache.
- `npm ci` for reproducible installs.
- `npm run check` (Astro/TypeScript validation).
- `npm run build` with `SITE_URL` and `BASE_PATH`.
- Upload `dist/` as the Pages artifact.
- Deploy with the official Pages actions.
- Permissions: `contents: read`, `pages: write`, `id-token: write`.
- Concurrency: one production deployment at a time; cancel in-progress runs.
- Environment: `github-pages`.
- No secrets beyond the automatic Pages token.

### 13.3 Post-deploy verification

- Homepage loads with correct fonts and styles.
- Navigation works from `/portfolio/` and from subpages.
- Deep link `/portfolio/projects/<slug>/` loads directly.
- 404 renders with correct assets.
- RSS and sitemap URLs resolve.
- No mixed content or console errors.
- Analytics request appears only when configured.
- Lighthouse passes on the deployed URL.

### 13.4 Custom domain migration

When a domain is available:

1. Add `public/CNAME` containing the domain.
2. Set `SITE_URL=https://<domain>` and `BASE_PATH=/`.
3. Configure DNS (A/AAAA or CNAME as required by GitHub Pages).
4. Enable HTTPS in repository settings.
5. Update canonical URLs, RSS, sitemap, and the OG image URL automatically through the site config.
6. Verify redirects from the old `github.io` URL.

No page or component should need editing for this migration.

---

## 14. Security and privacy

- Static site; no server, database, authentication, or user input.
- No secrets in the repository or client bundle. Analytics site code is public by design.
- External links use `rel="noopener noreferrer"` when opening a new tab.
- Email is intentionally public and unobfuscated for accessibility and reliability. Spam is accepted as a trade-off.
- No cookies, localStorage, or sessionStorage in first-party code.
- GoatCounter is cookieless and aggregate-only. No custom events or personal data.
- No embedded third-party content.
- No Content Security Policy header is available on GitHub Pages. Do not add a meta CSP that could break analytics or inline critical styles without a full audit.
- `Referrer-Policy: strict-origin-when-cross-origin` via meta tag.
- Dependencies are limited to official Astro packages; review `npm audit` before launch and monthly.
- If a résumé is added later, it must not contain a phone number or home address unless the owner explicitly wants it.

---

## 15. Maintainability and content operations

### 15.1 Adding a project

1. Create `src/content/projects/<slug>.mdx`.
2. Fill frontmatter and body using the template in [CONTENT_SPEC.md](./CONTENT_SPEC.md).
3. Add images under `src/assets/projects/<slug>/`.
4. Run `npm run dev`, review the page, and check status wording.
5. Commit and push. CI deploys.

Target time: ≤15 minutes for a prepared case study.

### 15.2 Adding a log post

1. Create `src/content/log/<slug>.md`.
2. Fill frontmatter and body.
3. Preview, check code blocks and links, commit, push.

### 15.3 Updating identity or "Currently"

- Edit `src/data/site.ts`.
- Keep values within the character limits in [CONTENT_SPEC.md](./CONTENT_SPEC.md).
- Review monthly. No build changes are needed beyond a commit.

### 15.4 Content checks

- Zod schema validation at build time.
- Duplicate slug detection via route collision.
- A lightweight `check:content` script run in CI:
  - Fails on `[[TODO` markers in `src/content/` and `src/data/`.
  - Fails on project body word counts outside 250-400 (excluding code and captions), if implemented.
  - Fails on missing required `h2` headings, if implemented.
  - Warns on descriptions over 160 characters.
- If the script becomes brittle, keep the TODO check and move the rest to the manual checklist. The TODO check is mandatory.

### 15.5 Version and dependency updates

- Commit `package-lock.json`.
- Update Astro and official integrations together, monthly or before launch.
- Run build, content checks, Lighthouse, and a visual pass after each update.
- Do not adopt a major framework version during the launch window.

---

## 16. Risks and mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Astro content API changes before implementation | Medium | Pin the version; implement against the current stable; isolate collection access in `lib/content.ts`. |
| Base-path bugs on GitHub Pages | High | Deploy a shell in Phase 1; one URL helper; test deep links and assets under `/portfolio/`. |
| Font subsetting or licensing mistakes | Medium | Use OFL fonts; commit licences; budget two hours; fall back to fewer weights. |
| Image build failures from missing assets | Medium | Validate image frontmatter; keep images per project; fail the build loudly. |
| MDX component import paths become brittle | Low | Use path aliases and a single `Figure` component; document the convention. |
| Analytics privacy assumptions are wrong for the jurisdiction | Medium | Cookieless, aggregate-only, optional; review before launch; remove if uncertain. |
| GitHub Pages cache headers are uncontrollable | Low | Hashed assets; keep HTML small; accept short caching delays after deploys. |
| Build time grows with large images | Low | Cap image dimensions and count; optimise before commit. |
| Content schema is too rigid for future project types | Low | Add optional fields, not new content systems; review after three projects. |
| No-JS menu remains open after an anchor click | Low | Acceptable fallback; JS enhancement closes it. |

---

## 17. Technical acceptance criteria

| ID | Criterion | Verification |
| --- | --- | --- |
| TS-AC-01 | `npm ci && npm run check && npm run build` succeeds from a clean checkout. | CI and local run |
| TS-AC-02 | Deployment to GitHub Pages succeeds on push to `main` and serves the site under a subpath. | Live URL |
| TS-AC-03 | No hard-coded root-relative internal URLs; all resolve under `/portfolio/`. | Grep and deployed link test |
| TS-AC-04 | Content collections reject invalid frontmatter and fail the build. | Negative test with invalid file |
| TS-AC-05 | Drafts are absent from routes, indexes, RSS, sitemap, and prev/next. | Build inspection |
| TS-AC-06 | Project and log pages are fully rendered HTML with content present before JavaScript runs. | View source, no-JS pass |
| TS-AC-07 | Total compressed JS ≤10 KB; fonts ≤180 KB; CSS ≤30 KB per page. | Build/network measurement |
| TS-AC-08 | Lighthouse mobile ≥95 in all categories on the deployed URL. | Lighthouse |
| TS-AC-09 | RSS validates and sitemap lists all public routes and no drafts/404. | Feed validator and sitemap inspection |
| TS-AC-10 | Canonical, OG, Twitter, and JSON-LD URLs are absolute and correct under the base path. | View source |
| TS-AC-11 | Analytics is absent when unconfigured and non-blocking when configured. | Build with/without env |
| TS-AC-12 | Site is usable with JavaScript disabled. | No-JS pass |
| TS-AC-13 | Fonts are self-hosted, preloaded where specified, and licensed. | Network and repository inspection |
| TS-AC-14 | No secrets, cookies, or first-party storage. | Code and network inspection |
| TS-AC-15 | A custom-domain migration requires only environment/CNAME changes. | Configuration review |
| TS-AC-16 | An empty log collection builds successfully, hides the homepage section, renders `/log/` empty state, and produces a valid empty RSS feed. | Build fixture |
| TS-AC-17 | No résumé link or `resume.pdf` reference renders when the optional value is absent. | Build inspection |
