# Implementation Plan — Ticket Execution

**Project:** Debangshu Chakraborty portfolio
**Document status:** Ready for execution
**Date:** 08 December 2026
**Execution ledger:** [`../state.md`](../state.md)
**Source specifications:** [`./spec/PRD.md`](./spec/PRD.md), [`./spec/DESIGN_SYSTEM.md`](./spec/DESIGN_SYSTEM.md), [`./spec/UI_UX_SPEC.md`](./spec/UI_UX_SPEC.md), [`./spec/TECHNICAL_SPEC.md`](./spec/TECHNICAL_SPEC.md), [`./spec/COMPONENT_SPEC.md`](./spec/COMPONENT_SPEC.md), [`./spec/CONTENT_SPEC.md`](./spec/CONTENT_SPEC.md), [`./spec/IMPLEMENTATION_PLAN.md`](./spec/IMPLEMENTATION_PLAN.md)

---

## 1. How to use this plan

1. **Read [`state.md`](../state.md) first.** It is the live ledger and overrides any assumption about progress.
2. Read the ticket in this document.
3. Read every file listed under **Read before starting**.
4. Confirm every **Blocker** is marked `done` in `state.md`.
5. Claim the ticket in `state.md` before editing files.
6. Implement only the ticket scope.
7. Run the **Acceptance** and **Verification** checks.
8. Update `state.md` with the result, files, commands, commit, and next action.

A fresh agent must be able to execute a ticket using only `state.md`, this plan, the listed specs, the repository, and the reference images. If a ticket is ambiguous, stop and record the ambiguity in `state.md`; do not invent scope.

---

## 2. Delivery model

### 2.1 There is no runtime backend

The product is a static Astro site. “Backend” in this plan means the **content/data/build layer**:

- content collections and Zod schemas
- typed site data and navigation
- content query/sort/filter helpers
- feed, sitemap, and robots endpoints
- deployment/build configuration

It does **not** mean a server, API, database, authentication, or runtime request handling. Those are out of scope for v1.

### 2.2 Frontend and data stay separate

| Layer | Tickets | May touch | Must not touch |
| --- | --- | --- | --- |
| Data / backend-equivalent | T02, T04, T12 | `src/data/`, `src/content/`, `src/lib/`, `src/types.ts`, `src/content.config.ts`, content assets, feed/sitemap/robots endpoints | `.astro` UI components, page layouts, CSS, visual design |
| Frontend | T03, T05-T11 | `src/components/`, `src/layouts/`, `src/pages/`, `src/styles/`, figure placement inside approved MDX | schemas, content query helpers, site data values, feed endpoints |
| Platform | T00, T01, T01B, T13, T14 | project config, CI, analytics integration, release checks, small cross-cutting fixes | product content, new features, visual redesign |
| QA | T14A | `tests/`, Playwright config, test scripts and test dependencies | product code, content, data, schemas, visual changes |

If a ticket needs a change in another layer, stop and add a new ticket to `state.md`. Do not mix layers in one ticket.

**Exception:** T05 may add `<Figure>` imports and figure placement to the approved project MDX. It may not change frontmatter, case-study copy, status, or metadata.

### 2.3 What “vertical slice” means here

A ticket must produce one of these:

- a user-visible capability that works end to end through its route or section
- a complete, independently verifiable data contract with real content and a clear consumer
- a release/measurement capability that can be verified on its own

No horizontal tickets such as “all CSS”, “all schemas”, or “all components”. T00 (scaffold) and T03 (visual shell) are the only foundation slices; both produce a working, verifiable artifact.

**Vertical slices with a strict layer split:** because a ticket may not mix data and UI, a feature that needs both is delivered as a **data contract ticket** plus a **surface ticket**. The data ticket is vertical within the backend-equivalent layer: it ships real content, a small public interface, and a named consumer. The surface ticket then delivers the visible feature against that stable contract. This is the closest possible adherence to both rules for a static site.

### 2.4 Deep modules, small interfaces

The implementation should keep these boundaries:

| Module | Public interface | Owns |
| --- | --- | --- |
| `src/data/site.ts` | `site` object | Identity, links, hero copy, contact intro, Currently, skills |
| `src/data/about.ts` | `about` object | About paragraphs and facts |
| `src/data/navigation.ts` | `navigation` array | Nav labels, hrefs, matching rules |
| `src/data/contributions.ts` | `contributions` array | Verified open-source entries |
| `src/lib/paths.ts` | `withBase`, `absoluteUrl`, `stripBase` | Base-path and canonical URL logic |
| `src/lib/content.ts` | `getVisibleProjects`, `getVisiblePosts`, `getProjectNeighbours`, `getPostNeighbours`, `getHomepageProjects` | Content filtering, sorting, neighbours |
| `src/lib/dates.ts` | `formatDate` | `08 Dec 2026` display format |
| `src/lib/reading-time.ts` | `readingTime` | Word-count-based reading time |
| `src/content.config.ts` | Zod schemas | Project and log contracts |
| `src/types.ts` | Shared types | View models and component contracts |

Rules:

- Pages compose; components render; data modules hold data; `lib` holds pure logic.
- No component calls `getCollection`. Pages query and pass typed view models.
- No page parses Markdown or calculates dates itself.
- No module reaches into another module’s internals.
- Avoid barrel files and generic “utils” dumping grounds.

---

## 3. Global blockers for every ticket

These apply before any ticket starts:

- [ ] `state.md` has been read, and the ticket is marked `ready` or explicitly claimed.
- [ ] All dependencies in the ticket are marked `done` in `state.md`.
- [ ] Every spec in **Read before starting** has been read at the named sections.
- [ ] The working tree is clean, or the agent has recorded existing changes in `state.md`.
- [ ] No other agent is editing the same files. Check the active claims.
- [ ] Node.js 22 LTS and npm are available.
- [ ] `npm ci` has completed after `package.json` exists (T01 onward).
- [ ] For frontend tickets: references A-F and the design system §13 have been reviewed.
- [ ] For data tickets: the relevant content is approved in `CONTENT_SPEC.md`.
- [ ] For release ticket: all tickets are `done` and the content is frozen.

---

## 4. Ticket graph

```
T00 Scaffold
 ├─> T01 Pages config
 │    └─> T01B Live Pages (external enablement)
 └─> T02 Data contracts
       ├─> T04 Content pipeline
       └─> T03 Visual shell (also needs T01)

T03 + T04 ─> T05 Project detail
T05 + T04 ─> T06 Projects browse
T06 + T05 ─> T07 Log routes + empty state
T06 + T07 ─> T08 Hero + Currently
T06 + T02 ─> T09 Skills + About + Contact
T09 + T02 ─> T10 Open source
T03 ─> T11 404
T04 + T05 + T07 ─> T12 Feeds, sitemap, robots
T01 + T03 ─> T13 Analytics
T13 + T01B ─> T14A Independent QA
T14A ─> T14 Release QA
```

Parallel-safe after T04:

- T05 must finish before T06.
- T07 and T09 can run in parallel after T06, but both may touch `index.astro`; coordinate or sequence them.
- T11 and T13 can run in parallel with T07/T09.
- T12 can start after T05 and T07.
- T14 is last.

To minimise conflicts, the default order is **T00 → T01 → T02 → T03 → T04 → T05 → T06 → T07 → T08 → T09 → T10 → T11 → T12 → T13 → T01B → T14A → T14**.

---

## 5. Ticket index

| ID | Ticket | Layer | Vertical outcome | Depends on | Initial state |
| --- | --- | --- | --- | --- | --- |
| T00 | Scaffold and structure guardrails | Platform | A clean Astro project that builds and enforces folder boundaries | — | ready |
| T01 | GitHub Pages pipeline configuration | Platform | Workflow + local `/portfolio/` base-path verification | T00, remote repo | blocked |
| T01B | Enable Pages and verify live deployment | Platform | Live URL under `/portfolio/` with correct assets | T01, Pages source enabled | blocked |
| T02 | Identity, navigation, skills, contributions, path contracts | Data | Typed real data that all UI tickets consume | T00, content approval | blocked |
| T03 | Design tokens, fonts, and app shell | Frontend | Navigable, styled shell with header, footer, skip link, metadata | T01, T02, reference review | blocked |
| T04 | Content pipeline, project content, media, helpers | Data | Validated project record and reusable content helpers | T00, T02, approved case study | blocked |
| T05 | Project detail page | Frontend | A complete project case study at `/projects/particle-simulation/` | T03, T04 | blocked |
| T06 | Projects browsing | Frontend | Homepage preview + `/projects/` index with working detail links | T05, T04 | blocked |
| T07 | Log routes and empty state | Frontend | Reproducible empty `/log/` route and hidden homepage section | T06, T05, T04 | blocked |
| T08 | Homepage hero and Currently | Frontend | Identity-first homepage opening with working actions | T06, T07, T02 | blocked |
| T09 | Skills, About, Contact | Frontend | Complete profile and contact slice | T06, T02, About approval | blocked |
| T10 | Open source section | Frontend | Five verified merged PRs rendered and linked | T09, T02 | blocked |
| T11 | 404 page | Frontend | Branded not-found recovery page | T03 | blocked |
| T12 | RSS, sitemap, robots | Data | Valid feed and discovery endpoints, including empty log | T04, T05, T07 | blocked |
| T13 | GoatCounter analytics | Platform | Production-only, cookieless analytics with site code `debangshu` | T01, T03 | blocked |
| T14A | Independent QA and test suite | QA | Fresh-agent browser, content, design, and accessibility test suite | T00-T13, T01B | blocked |
| T14 | Release QA and launch | Platform | All gates pass and the site is live | All tickets + T14A | blocked |

---

## 6. Tickets

### T00 — Scaffold and structure guardrails

**Layer:** Platform
**Goal:** Create the Astro project, strict TypeScript setup, folder boundaries, aliases, and scripts. No product UI beyond a plain buildable page.
**Vertical outcome:** `npm run dev` serves a page; `npm run check` and `npm run build` pass; the repository structure enforces data/frontend separation.

**Blockers**

- None, beyond the global blockers.
- Node.js 22 LTS available.
- The spec set is approved for implementation.

**Read before starting**

- [`spec/PRD.md`](./spec/PRD.md) §6-7
- [`spec/TECHNICAL_SPEC.md`](./spec/TECHNICAL_SPEC.md) §1-4, §7
- [`spec/COMPONENT_SPEC.md`](./spec/COMPONENT_SPEC.md) §1
- [`../state.md`](../state.md)

**Owned files**

- `package.json`, `package-lock.json`
- `astro.config.mjs`
- `tsconfig.json`
- `.nvmrc`, `.gitignore`
- `README.md`
- `src/pages/index.astro` (plain scaffold only)
- `src/{components,content,data,layouts,lib,pages,styles}/README.md` boundary notes
- `src/types.ts` (empty or minimal placeholder only)

**Interface decisions**

- npm, Astro static output, TypeScript strict.
- Aliases: `@components/*`, `@data/*`, `@layouts/*`, `@lib/*`, `@styles/*`, `@assets/*`.
- Scripts: `dev`, `build`, `preview`, `check` (`astro check`), `typecheck` (`tsc --noEmit`).
- Dependencies limited to Astro and official integrations: `astro`, `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`, `@astrojs/check`, `typescript`. No UI framework, CSS framework, icon package, or animation library.

**Tasks**

1. Initialise npm and install the approved dependencies.
2. Create the Astro config with static output and the alias setup.
3. Create the strict `tsconfig.json`.
4. Create the directory skeleton and boundary READMEs.
5. Add the scripts and Node version file.
6. Create a plain `src/pages/index.astro` that renders “Portfolio scaffold” with no design system, no site data, and no components.
7. Add a repository README describing local development and boundaries.
8. Run the checks and commit.

**Acceptance criteria**

- [ ] `npm ci` succeeds from a clean checkout.
- [ ] `npm run typecheck` passes.
- [ ] `npm run check` passes.
- [ ] `npm run build` succeeds and emits `dist/`.
- [ ] The folder structure matches the plan.
- [ ] The aliases resolve in a TypeScript import.
- [ ] No design tokens, components, real content, analytics, or deployment workflow exist yet.
- [ ] `README.md` documents structure and commands.
- [ ] `state.md` is updated: T00 `done`; T01 and T02 `ready`.

**Verification**

```powershell
npm ci
npm run typecheck
npm run check
npm run build
```

**Out of scope:** styles, fonts, header/footer, content collections, pages beyond the scaffold, CI, analytics.

---

### T01 — GitHub Pages pipeline configuration

**Layer:** Platform
**Goal:** Add the GitHub Pages workflow, environment configuration, and local `/portfolio/` base-path verification. Live enablement is a separate platform ticket, T01B.
**Vertical outcome:** A local production-like build serves correctly under `/portfolio/`, and the workflow is ready to deploy once Pages is enabled.

**Blockers**

- T00 `done`.
- GitHub repository `debangshuc/portfolio` exists.
- No requirement for Pages to be enabled yet.

**Read before starting**

- [`spec/TECHNICAL_SPEC.md`](./spec/TECHNICAL_SPEC.md) §4.3, §13
- [`spec/IMPLEMENTATION_PLAN.md`](./spec/IMPLEMENTATION_PLAN.md) §7
- [`../state.md`](../state.md)

**Owned files**

- `.github/workflows/deploy.yml`
- `astro.config.mjs`
- `README.md` deployment section
- `src/pages/index.astro` only if a base-path check needs a relative link

**Tasks**

1. Configure `site` and `base` from environment variables.
2. Set `trailingSlash: 'always'`, directory build format, and HTML compression.
3. Add the Pages workflow with Node 22, `npm ci`, `npm run check`, `npm run build`, artifact upload, and deploy.
4. Add pull-request build checks without deployment.
5. Build locally with `BASE_PATH=/portfolio`, serve the preview, and verify the base path and sitemap URLs.

**Acceptance criteria**

- [ ] Workflow exists with correct permissions, concurrency, and PR-only checks.
- [ ] Local build with `BASE_PATH=/portfolio` and `SITE_URL=https://debangshuc.github.io` succeeds.
- [ ] Local preview serves at `/portfolio/`; root `/` does not accidentally serve the site.
- [ ] No root-relative asset/link breaks under the subpath.
- [ ] Pull requests run build/check and do not deploy.
- [ ] No secrets are required beyond the Pages token/permissions.
- [ ] `state.md` is updated.

**Verification**

```powershell
$env:BASE_PATH="/portfolio"
$env:SITE_URL="https://debangshuc.github.io"
npm run typecheck
npm run check
npm run build
npm run preview
```

**Out of scope:** enabling Pages, live URL verification (T01B), visual design, content, analytics, 404 polish.

---

### T01B — Enable Pages and verify live deployment

**Layer:** Platform
**Goal:** Enable GitHub Pages for the repository, run the workflow, and verify the live site under the `/portfolio/` base path.
**Vertical outcome:** `https://debangshuc.github.io/portfolio/` serves the current commit with correct links and assets.

**Blockers**

- T01 `done` (workflow and local base verification).
- Repository **Settings → Pages → Source** is set to **GitHub Actions**.
- Optional repository variables `SITE_URL=https://debangshuc.github.io` and `BASE_PATH=/portfolio` are set. The workflow has fallbacks.
- Push access to `main`.

**Read before starting**

- [`spec/TECHNICAL_SPEC.md`](./spec/TECHNICAL_SPEC.md) §13
- [`spec/IMPLEMENTATION_PLAN.md`](./spec/IMPLEMENTATION_PLAN.md) §7
- [`../state.md`](../state.md)

**Owned files**

- `.github/workflows/deploy.yml` only if a deployment fix is required
- `README.md` live URL note

**Tasks**

1. Enable Pages source: GitHub Actions.
2. Push the current `main`.
3. Watch the deploy workflow to green.
4. Verify the live URL, a deep path, and an asset under `/portfolio/`.
5. Record the deployment URL in `state.md`.

**Acceptance criteria**

- [ ] Pages source is GitHub Actions.
- [ ] The deploy workflow completes successfully.
- [ ] `https://debangshuc.github.io/portfolio/` loads.
- [ ] A deep path and an asset resolve under `/portfolio/`.
- [ ] No secrets are exposed.
- [ ] `state.md` records the live URL and commit.

**Verification**

Open the live URL, workflow run, and a deep path. Inspect the network panel for asset 404s.

**Out of scope:** final 404, SEO/feed validation, release QA (T14).

---

### T02 — Identity, navigation, skills, contributions, path contracts

**Layer:** Data / backend-equivalent
**Goal:** Encode the approved identity, links, hero copy, contact intro, About copy, Currently, skills, and five contributions as typed modules with small interfaces.
**Vertical outcome:** A stable data contract that every UI ticket consumes without touching data values.

**Blockers**

- T00 `done`.
- Identity, education, contact, Currently, skills, and contributions are approved in `CONTENT_SPEC.md`.
- About copy may be added from the current revised draft, but T09 remains blocked until final copy approval.

**Read before starting**

- [`spec/CONTENT_SPEC.md`](./spec/CONTENT_SPEC.md) §13, §17.1-17.3, §17.6-17.7
- [`spec/TECHNICAL_SPEC.md`](./spec/TECHNICAL_SPEC.md) §4.3, §5.4-5.5
- [`spec/COMPONENT_SPEC.md`](./spec/COMPONENT_SPEC.md) §1.2
- [`../state.md`](../state.md)

**Owned files**

- `src/types.ts`
- `src/data/site.ts`
- `src/data/about.ts`
- `src/data/navigation.ts`
- `src/data/contributions.ts`
- `src/lib/paths.ts`
- Optional: a small temporary type-check script, removed before handoff

**Interfaces**

```ts
export interface SiteData {
  name: string;
  role: string;
  email: string;
  description: string;
  availability: string;
  links: { github: string; linkedin: string; source?: string; resume?: string };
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
  contact: { text: string };
  currently: Array<{ label: 'Building' | 'Learning' | 'Reading'; value: string; href?: string }>;
  skills: SkillGroup[];
}
```

- `about.ts` exports `{ paragraphs: string[]; facts: Array<{ label: string; value: string }> }`.
- `navigation.ts` exports an array of `NavItem`.
- `contributions.ts` exports the five verified PR entries.
- `paths.ts` exports `withBase`, `absoluteUrl`, and `stripBase`.
- No UI, CSS, or `.astro` files.

**Tasks**

1. Write the real data from `CONTENT_SPEC` §17. No placeholders.
2. Add the five merged PRs with exact titles, dates, URLs, and `Merged` status.
3. Implement `withBase` for path-plus-anchor URLs, pure anchors, external URLs, and the `/portfolio` base.
4. Implement `absoluteUrl` for canonical URLs.
5. Implement `stripBase` for active navigation comparison.
6. Add the `about` module using the 135-word revised copy.
7. Verify types and run a small import check.

**Acceptance criteria**

- [ ] `npm run typecheck` passes.
- [ ] `site.ts` contains the approved identity, education meta, links, hero copy, contact intro, Currently, and skills.
- [ ] `about.ts` contains the revised 120-200 word About copy and facts.
- [ ] `navigation.ts` contains Projects, Log, Skills, About, Contact with correct hrefs and matching rules.
- [ ] `contributions.ts` contains exactly five merged PRs, no duplicates.
- [ ] `withBase('/#skills')` returns `/portfolio/#skills`; `withBase('#contact')` returns `#contact`.
- [ ] No `.astro`, CSS, or component files are created.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run typecheck
npm run check
```

**Out of scope:** content collections, project/log schemas, SEO components, pages.

---

### T03 — Design tokens, fonts, and app shell

**Layer:** Frontend
**Goal:** Implement the visual system foundations and the global shell: tokens, self-hosted fonts, reset/global CSS, BaseLayout/BaseHead, skip link, header, navigation, mobile disclosure, footer, and a minimal home page.
**Vertical outcome:** A navigable, responsive shell at `/` with the real identity, 64 px sticky header, mobile menu, footer, skip link, and page metadata.

**Blockers**

- T01 `done` (local `/portfolio/` base path verified; live Pages is T01B).
- T02 `done` (identity/navigation data).
- References A-F reviewed.
- Font files can be downloaded/subset; licences available.

**Read before starting**

- [`spec/DESIGN_SYSTEM.md`](./spec/DESIGN_SYSTEM.md) §2-10, §13, §14
- [`spec/UI_UX_SPEC.md`](./spec/UI_UX_SPEC.md) §2, §9, §10, §12
- [`spec/COMPONENT_SPEC.md`](./spec/COMPONENT_SPEC.md) C01-C08
- [`spec/TECHNICAL_SPEC.md`](./spec/TECHNICAL_SPEC.md) §7-8
- [`references/A.jpg`](../references/A.jpg), `B.jpg`, `C.jpg`, `D.jpg`, `E.jpg`, `F.jpg`
- [`../state.md`](../state.md)

**Owned files**

- `src/styles/tokens.css`, `reset.css`, `global.css`
- `src/layouts/BaseLayout.astro`
- `src/components/BaseHead.astro`, `SkipLink.astro`, `Header.astro`, `NavLinks.astro`, `MobileMenu.astro`, `Footer.astro`, `Icon.astro`
- `src/pages/index.astro` shell
- Font assets and licence files

**Interface rules**

- Use only tokens from the design system. No raw hex values outside `tokens.css` and the syntax theme.
- Header height 64 px, sticky, opaque; no blur.
- Mobile menu uses native `<details>`; no framework.
- BaseHead takes title, description, canonical path, optional image, optional article metadata.
- The shell must not contain hero, projects, log, skills, About, or contact sections yet.

**Tasks**

1. Add self-hosted WOFF2 subsets and licences.
2. Implement tokens, reset, global styles, selection, focus ring, skip link, container, prose base.
3. Implement BaseLayout, BaseHead, SkipLink, Header, NavLinks, MobileMenu, Footer, Icon.
4. Add a minimal home shell that proves the header/footer and identity.
5. Implement the optional small menu enhancement for closing on link click/Escape.
6. Verify at 320, 768, 1024, and 1440 px.

**Acceptance criteria**

- [ ] Fonts load locally; no Google Fonts/CDN requests.
- [ ] Header is 64 px, sticky, opaque, with the real wordmark and five nav items.
- [ ] Mobile menu works without JavaScript and closes with Escape when JS is available.
- [ ] Skip link is first focusable and targets `main`.
- [ ] Footer contains identity, navigation, contact links, RSS, and meta.
- [ ] Focus is visible; contrast matches the design system.
- [ ] No horizontal scroll at 320 px.
- [ ] BaseHead emits a unique title, description, canonical URL, OG/Twitter basics, and theme colour. Favicon/OG image are added in T14 if not present.
- [ ] No sections from T05-T10 exist yet.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run check
npm run build
npm run preview
```

Manual: 320/768/1024/1440 px, keyboard tab order, no-JS menu, Lighthouse shell.

**Out of scope:** hero, Currently, projects, log, skills, About, contact content, 404, analytics.

---

### T04 — Content pipeline, project content, media, helpers

**Layer:** Data / backend-equivalent
**Goal:** Implement content collections, schemas, project MDX, media assets, and pure content helpers.
**Vertical outcome:** A validated Particle Simulation record with approved copy, media, and query helpers that the project pages can consume.

**Blockers**

- T00 and T02 `done`.
- Approved case study in `CONTENT_SPEC` §17.11.
- Source GIF and PNG diagrams available from the project repository.
- No other agent editing `src/content/` or `src/lib/content.ts`.

**Read before starting**

- [`spec/TECHNICAL_SPEC.md`](./spec/TECHNICAL_SPEC.md) §5-6
- [`spec/CONTENT_SPEC.md`](./spec/CONTENT_SPEC.md) §6, §17.4-17.5, §17.11
- [`spec/PRD.md`](./spec/PRD.md) §8
- [`../state.md`](../state.md)

**Owned files**

- `src/content.config.ts`
- `src/content/projects/particle-simulation.mdx`
- `src/content/log/.gitkeep`
- `src/assets/projects/particle-simulation/preview-frame.webp`
- `src/assets/projects/particle-simulation/collision-detection.png`
- `src/lib/content.ts`
- `src/lib/dates.ts`
- `src/lib/reading-time.ts`

**Interfaces**

- `ProjectStatus`, `ProjectSummary`, `PostSummary` in `src/types.ts` (extend only if T02 did not define them).
- `getVisibleProjects()` — non-draft, sorted by `featured` desc, `order` asc, `updated` desc.
- `getVisiblePosts()` — non-draft, `publishedAt` desc.
- `getHomepageProjects(limit = 3)`.
- `getProjectNeighbours(slug)`, `getPostNeighbours(slug)`.
- `formatDate(date)` → `08 Dec 2026`.
- `readingTime(body)` → rounded minutes, minimum 1.

**Tasks**

1. Implement the Zod schemas and content collections.
2. Write the approved MDX body exactly (271 words) with frontmatter and cover path.
3. Extract a still frame around frame 100 from `preview.gif` using Pillow; export WebP.
4. Copy/optimise `Collision Detection.png` as the second figure source.
5. Add the empty log collection placeholder (no Markdown post).
6. Implement content helpers and date/reading-time utilities.
7. Validate the content through a temporary local check, then remove the temporary file.

**Acceptance criteria**

- [ ] Schema rejects invalid frontmatter, missing alt text when a cover exists, invalid enums, and missing required fields.
- [ ] The project entry has status `prototype`, stack `C`/`Raylib`, public repository URL, start `2026-05`, updated `2026-05-19`.
- [ ] MDX body matches the approved copy and is 250-400 words.
- [ ] The still image is WebP, real output, under 250 KB, with the correct alt text.
- [ ] The diagram is real, under 250 KB, with the correct alt text.
- [ ] The log collection is empty; no placeholder post exists.
- [ ] Helpers filter drafts and sort deterministically.
- [ ] No `.astro` UI or CSS files are added in the final diff.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run typecheck
npm run check
npm run build
```

Use a temporary local page/script to query counts, then delete it before completion.

**Out of scope:** routes, components, page layouts, figure rendering.

---

### T05 — Project detail page

**Layer:** Frontend
**Goal:** Build the complete project case-study route at `/projects/particle-simulation/`: breadcrumb, title, summary, meta, body, figures, repo states, and end navigation.
**Vertical outcome:** A real project page that renders the approved 271-word case study with its two figures and metadata.

**Blockers**

- T03 and T04 `done`.
- No other agent editing shared project components.
- Approved case study and media.

**Read before starting**

- [`spec/UI_UX_SPEC.md`](./spec/UI_UX_SPEC.md) §5, §9-§12
- [`spec/DESIGN_SYSTEM.md`](./spec/DESIGN_SYSTEM.md) §10.12-10.13, §13
- [`spec/COMPONENT_SPEC.md`](./spec/COMPONENT_SPEC.md) C11, C17-C19, C30, C32-C35
- [`spec/CONTENT_SPEC.md`](./spec/CONTENT_SPEC.md) §17.4-17.5, §17.11
- References A-F
- [`../state.md`](../state.md)

**Owned files**

- `src/pages/projects/[slug].astro`
- `src/components/PageHeader.astro`, `Breadcrumb.astro`, `Prose.astro`, `Figure.astro`, `PostNav.astro`, `StatusBadge.astro`, `TechList.astro`, `ArrowLink.astro`
- Figure imports/placement in `src/content/projects/particle-simulation.mdx` only

**Tasks**

1. Implement the dynamic route with `getStaticPaths` from visible projects.
2. Implement the page header with breadcrumb, title, summary, status, stack, repository, and updated date.
3. Implement Prose, Figure, PostNav, StatusBadge, TechList, and ArrowLink.
4. Add the two figures to the MDX with captions and alt text from §17.11.
5. Handle no neighbours gracefully.
6. Verify the direct route and responsive layout.

**Acceptance criteria**

- [ ] `/projects/particle-simulation/` renders without JavaScript.
- [ ] One `h1`; required sections in order; body 250-400 words.
- [ ] Status, stack, repo link, and updated date are visible.
- [ ] Two figures render with captions and alt text; no GIF.
- [ ] No project index yet; direct URL works.
- [ ] Layout works at 320/768/1440 px; code blocks and figures do not cause page overflow.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run check
npm run build
npm run preview
```

Direct route, keyboard pass, image check, 320 px reflow.

**Out of scope:** projects index, homepage projects section, log.

---

### T06 — Projects browsing

**Layer:** Frontend
**Goal:** Add the projects preview to the homepage and the full `/projects/` index, using the editorial row pattern.
**Vertical outcome:** A visitor can browse real projects from the homepage or index and open the detail page.

**Blockers**

- T05 `done` (shared status/tech/header/arrow components).
- T04 `done` (project collection).
- No other agent editing `src/pages/index.astro`.

**Read before starting**

- [`spec/UI_UX_SPEC.md`](./spec/UI_UX_SPEC.md) §3.4, §4, §9-§12
- [`spec/DESIGN_SYSTEM.md`](./spec/DESIGN_SYSTEM.md) §10.2-10.3, §13
- [`spec/COMPONENT_SPEC.md`](./spec/COMPONENT_SPEC.md) C09, C10, C16-C19
- References A-F
- [`../state.md`](../state.md)

**Owned files**

- `src/pages/projects/index.astro`
- `src/components/Section.astro`, `SectionHeader.astro`, `ProjectList.astro`, `ProjectEntry.astro`, `EmptyState.astro`
- `src/pages/index.astro` projects section only

**Tasks**

1. Implement Section and SectionHeader with accessible heading IDs and scroll margin.
2. Create a local `sectionOrder` array in `src/pages/index.astro` with enabled flags and a small index computation helper. Numbers must be computed, not hardcoded.
3. Implement ProjectList and ProjectEntry with title-only link, status, stack, and arrow.
4. Implement `/projects/` with page header, full list, and empty state.
5. Add the homepage section with the “Current work” heading because no project is shipped.
6. Show “All projects” only when more than three projects exist.
7. Verify one-project layout and no card styling.

**Acceptance criteria**

- [ ] `/projects/` lists Particle Simulation and links to its detail page.
- [ ] Homepage shows one full-width project row under `01 / Projects`.
- [ ] Heading is “Current work” while no project is shipped.
- [ ] Status “Prototype” is visible; stack shows C and Raylib.
- [ ] No boxed cards, thumbnails, or hover-only content.
- [ ] Empty collection renders the honest empty state.
- [ ] Responsive 320/768/1440 px; no horizontal scroll.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run check
npm run build
npm run preview
```

**Out of scope:** log, hero, skills, About, contact, open source.

---

### T07 — Log routes and empty state

**Layer:** Frontend
**Goal:** Keep the log pipeline reproducible while launching it empty: `/log/` empty state, `/log/[slug]/` route code, hidden homepage Log section, and hidden RSS link.
**Vertical outcome:** A visitor sees an honest empty log state; a future post can be added without layout work.

**Blockers**

- T06 `done` (Section, PageHeader, ArrowLink).
- T05 `done` (PageHeader, Prose, PostNav).
- T04 `done` (empty log collection).

**Read before starting**

- [`spec/UI_UX_SPEC.md`](./spec/UI_UX_SPEC.md) §3.5, §6, §7, §11
- [`spec/COMPONENT_SPEC.md`](./spec/COMPONENT_SPEC.md) C20-C23, C31
- [`spec/DESIGN_SYSTEM.md`](./spec/DESIGN_SYSTEM.md) §10.4, §10.16
- [`spec/CONTENT_SPEC.md`](./spec/CONTENT_SPEC.md) §7.9, §17.8
- References A-F
- [`../state.md`](../state.md)

**Owned files**

- `src/pages/log/index.astro`
- `src/pages/log/[slug].astro`
- `src/components/LogList.astro`, `LogEntry.astro`, `DateText.astro`, `TagList.astro`
- `src/pages/index.astro` only if a hidden log section wrapper is added

**Tasks**

1. Implement the empty state page at `/log/`.
2. Implement the post route with `getStaticPaths`; it returns no paths while the collection is empty.
3. Implement LogList/LogEntry/DateText/TagList for future posts.
4. Test LogEntry with a temporary local fixture, then remove it.
5. Add `log` to the computed `sectionOrder` with `enabled: false` while the collection is empty.
6. Ensure the homepage Log section is absent when empty.
7. Ensure the RSS link is absent when empty.

**Acceptance criteria**

- [ ] `/log/` returns 200 and shows `NO ENTRIES`, one sentence, and an email link.
- [ ] Homepage has no Log section while the collection is empty.
- [ ] No RSS link appears on the log page or homepage.
- [ ] The hidden log does not consume a section number; Projects remains `01`.
- [ ] No placeholder or fake post exists.
- [ ] The post route code is present and builds zero pages.
- [ ] Temporary fixture is removed; final build is empty.
- [ ] Responsive 320/768 px; no layout break.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run check
npm run build
npm run preview
```

**Out of scope:** real log posts, tag pages, pagination, search.

---

### T08 — Homepage hero and Currently

**Layer:** Frontend
**Goal:** Add the identity-first hero and the Building/Learning/Reading strip at the top of the homepage.
**Vertical outcome:** A visitor immediately sees the name, systems focus, broader SDE objective, actions, availability, and current work.

**Blockers**

- T06 and T07 `done` (projects/log destinations exist).
- T02 `done` (site data).
- No other agent editing `index.astro`.

**Read before starting**

- [`spec/UI_UX_SPEC.md`](./spec/UI_UX_SPEC.md) §3.1-3.3, §9-§12
- [`spec/DESIGN_SYSTEM.md`](./spec/DESIGN_SYSTEM.md) §2-6, §13
- [`spec/COMPONENT_SPEC.md`](./spec/COMPONENT_SPEC.md) C12-C15, C30
- [`spec/CONTENT_SPEC.md`](./spec/CONTENT_SPEC.md) §5.1-5.2, §17.1, §17.3
- References A-F
- [`../state.md`](../state.md)

**Owned files**

- `src/components/Hero.astro`, `HeroGrid.astro`, `MetaList.astro`, `Currently.astro`
- `src/pages/index.astro` hero and Currently placement

**Tasks**

1. Implement the hero with eyebrow, two-line name, focus, objective, actions, and meta.
2. Implement the static CSS grid.
3. Implement the Currently strip with the three supplied items.
4. Place hero and Currently above Projects.
5. Verify the name break, spacing, and actions.

**Acceptance criteria**

- [ ] One `h1`; name breaks into two lines on desktop and wraps naturally on mobile.
- [ ] Focus and objective copy matches the broader SDE positioning.
- [ ] Actions link to `/projects/` and `/log/`.
- [ ] Meta shows Focus, Studying, Status.
- [ ] Currently shows Building, Learning, Reading exactly as supplied.
- [ ] Hero has no image; grid is static and subtle.
- [ ] Responsive 320/768/1440 px; no overflow.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run check
npm run build
npm run preview
```

**Out of scope:** projects, log, profile sections, open source.

---

### T09 — Skills, About, Contact

**Layer:** Frontend
**Goal:** Add the profile sections: grouped skills with evidence, concise About, facts, and contact.
**Vertical outcome:** A visitor can understand the toolkit, background, and how to make contact.

**Blockers**

- T06 `done` (Section/SectionHeader).
- T02 `done` (site/about data).
- **About copy final approval** recorded in `state.md`.
- No other agent editing `index.astro`.

**Read before starting**

- [`spec/UI_UX_SPEC.md`](./spec/UI_UX_SPEC.md) §3.6, §3.8, §3.9
- [`spec/DESIGN_SYSTEM.md`](./spec/DESIGN_SYSTEM.md) §10.8-10.10
- [`spec/COMPONENT_SPEC.md`](./spec/COMPONENT_SPEC.md) C24, C27-C29
- [`spec/CONTENT_SPEC.md`](./spec/CONTENT_SPEC.md) §8-9, §17.1, §17.6
- References A-F
- [`../state.md`](../state.md)

**Owned files**

- `src/components/Skills.astro`, `About.astro`, `FactsList.astro`, `Contact.astro`
- `src/pages/index.astro` profile sections only

**Tasks**

1. Implement Skills as a definition list with evidence links and no proficiency bars.
2. Implement About with the approved 135-word copy and facts.
3. Implement Contact with mailto, GitHub, LinkedIn, and no résumé link.
4. Add the sections to the existing computed `sectionOrder` array: Skills, About, Contact. Do not hardcode numbers; when Open source lands in T10, indices must shift automatically.
5. Verify copy length and link targets.

**Acceptance criteria**

- [ ] Skills shows four groups and evidence links; no collision detection/graphics skill.
- [ ] About is 120-200 words, factual, and broader than systems-only.
- [ ] Contact email is visible and `mailto:` works.
- [ ] No résumé link renders.
- [ ] Section numbers are computed and sequential for the currently visible sections; no hardcoded gaps.
- [ ] Responsive 320/768/1440 px; no overflow.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run check
npm run build
npm run preview
```

**Out of scope:** open source section, 404, feeds.

---

### T10 — Open source section

**Layer:** Frontend
**Goal:** Render the five verified merged PRs as an editorial contribution list.
**Vertical outcome:** A visitor can see and open the five contributions; the section disappears when the data array is empty.

**Blockers**

- T09 `done` (Section/SectionHeader and homepage composition stable).
- T02 `done` (contributions data).
- No other agent editing `index.astro`.

**Read before starting**

- [`spec/UI_UX_SPEC.md`](./spec/UI_UX_SPEC.md) §3.7
- [`spec/COMPONENT_SPEC.md`](./spec/COMPONENT_SPEC.md) C25-C26
- [`spec/CONTENT_SPEC.md`](./spec/CONTENT_SPEC.md) §10, §17.7
- [`spec/DESIGN_SYSTEM.md`](./spec/DESIGN_SYSTEM.md) §10.5
- References A-F
- [`../state.md`](../state.md)

**Owned files**

- `src/components/Contributions.astro`, `ContributionEntry.astro`
- `src/pages/index.astro` open-source section only

**Tasks**

1. Implement the section and rows.
2. Render project, type, title link, date, and Merged status.
3. Insert Open source into the computed `sectionOrder` between Skills and About; numbers must update automatically.
4. Verify external link behaviour and the empty-array conditional.

**Acceptance criteria**

- [ ] Five rows, exact titles, dates, and URLs from §17.7.
- [ ] All links are external-safe and announce a new tab.
- [ ] Status is “Merged” as text, not colour alone.
- [ ] Empty array hides the section with no gap/number.
- [ ] With five entries, homepage numbering is sequential: Projects 01, Skills 02, Open source 03, About 04, Contact 05.
- [ ] Responsive 320/768/1440 px.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run check
npm run build
npm run preview
```

**Out of scope:** contribution graphs, live GitHub fetching, stars/forks.

---

### T11 — 404 page

**Layer:** Frontend
**Goal:** Add the custom 404 page with clear recovery links.
**Vertical outcome:** A missing path returns a branded, useful error page.

**Blockers**

- T03 `done`.

**Read before starting**

- [`spec/UI_UX_SPEC.md`](./spec/UI_UX_SPEC.md) §8, §11
- [`spec/DESIGN_SYSTEM.md`](./spec/DESIGN_SYSTEM.md) §10.17, §13
- References A-F
- [`../state.md`](../state.md)

**Owned files**

- `src/pages/404.astro`

**Tasks**

1. Add the 404 page using BaseLayout.
2. Add Home, Projects, and Log links.
3. Add `noindex`.
4. Verify under the `/portfolio/` base path.

**Acceptance criteria**

- [ ] `dist/404.html` is emitted.
- [ ] Page has one `h1`, mono 404 kicker, and three recovery links.
- [ ] Links work under the subpath.
- [ ] No terminal joke, ASCII art, or autoplay.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run build
npm run preview
```

**Out of scope:** search, redirects, analytics events.

---

### T12 — RSS, sitemap, robots

**Layer:** Data / backend-equivalent
**Goal:** Add build-time discovery endpoints: valid RSS (empty allowed), sitemap, and robots.
**Vertical outcome:** Crawlers and feed readers get correct absolute URLs; the empty log produces a valid feed.

**Blockers**

- T04 `done` (content helpers).
- T05 and T07 `done` (project/log routes exist).
- No content changes during the ticket.

**Read before starting**

- [`spec/TECHNICAL_SPEC.md`](./spec/TECHNICAL_SPEC.md) §6.5, §9
- [`spec/CONTENT_SPEC.md`](./spec/CONTENT_SPEC.md) §12
- [`spec/UI_UX_SPEC.md`](./spec/UI_UX_SPEC.md) §6
- [`../state.md`](../state.md)

**Owned files**

- `src/pages/rss.xml.ts`
- `src/pages/robots.txt.ts`
- `astro.config.mjs` sitemap integration
- No UI files

**Tasks**

1. Implement the RSS endpoint from visible posts.
2. Ensure zero posts yields a valid empty feed.
3. Configure the sitemap with the site URL and base path.
4. Exclude drafts and 404.
5. Generate robots.txt with the absolute sitemap URL.
6. Verify absolute URLs under `/portfolio/`.

**Acceptance criteria**

- [ ] `/rss.xml` validates with zero posts and with a temporary one-post fixture (fixture removed).
- [ ] `/sitemap-index.xml` lists public routes, not drafts or 404.
- [ ] `/robots.txt` allows crawling and references the sitemap.
- [ ] All URLs are absolute and include the base path.
- [ ] No UI or content changes in the final diff.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run check
npm run build
npm run preview
```

**Out of scope:** per-page OG images, JSON feed, pagination.

---

### T13 — GoatCounter analytics

**Layer:** Platform
**Goal:** Add production-only, cookieless GoatCounter analytics with site code `debangshu`.
**Vertical outcome:** A production page loads the correct endpoint once; local builds and unset configurations remain clean.

**Blockers**

- T01 and T03 `done`.
- GoatCounter site code `debangshu` supplied.
- No other agent editing BaseLayout.

**Read before starting**

- [`spec/TECHNICAL_SPEC.md`](./spec/TECHNICAL_SPEC.md) §8.3, §14
- [`spec/PRD.md`](./spec/PRD.md) FR-12, M11
- [`../state.md`](../state.md)

**Owned files**

- `src/components/Analytics.astro` (or equivalent)
- `src/layouts/BaseLayout.astro`
- `.env.example` if present
- No content files

**Tasks**

1. Add the production-only script tag with `https://debangshu.goatcounter.com/count`.
2. Gate it on `PUBLIC_GOATCOUNTER_SITE=debangshu`.
3. Confirm no script in development or when unset.
4. Confirm no cookies, no banner, and no blocking.
5. Document the dashboard link-domain update in the launch checklist (manual).

**Acceptance criteria**

- [ ] Production build with env set includes the correct endpoint once.
- [ ] Development/unset build includes no analytics request.
- [ ] Script is async/deferred and does not block rendering.
- [ ] No cookies or first-party storage are introduced.
- [ ] No consent banner.
- [ ] `state.md` is updated.

**Verification**

```powershell
npm run build
npm run preview
```

Inspect network and storage.

**Out of scope:** custom events, dashboards, self-hosting.

---

### T14A — Independent QA and test suite

**Layer:** QA (fresh, independent agents)
**Goal:** Create and run a comprehensive browser/content/design/accessibility test suite against the completed site without modifying product code.
**Vertical outcome:** An independent test report that challenges every acceptance criterion and either passes or files precise defects for T14.

**Blockers**

- T00-T13 and T01B `done` (live URL available).
- Product code and content frozen for the audit.
- Fresh agents with no prior implementation context. They must not have written T00-T13.

**Read before starting**

- [`spec/PRD.md`](./spec/PRD.md) §11
- [`spec/CONTENT_SPEC.md`](./spec/CONTENT_SPEC.md) §16, §17
- [`spec/UI_UX_SPEC.md`](./spec/UI_UX_SPEC.md) §13
- [`spec/COMPONENT_SPEC.md`](./spec/COMPONENT_SPEC.md) §13
- [`spec/TECHNICAL_SPEC.md`](./spec/TECHNICAL_SPEC.md) §17
- [`spec/DESIGN_SYSTEM.md`](./spec/DESIGN_SYSTEM.md) §13-14
- [`../state.md`](../state.md)

**Owned files**

- `tests/**`
- `playwright.config.ts`
- `package.json` test scripts and test-only dev dependencies
- `package-lock.json`
- A QA report in `state.md` or `docs/qa/` (no product code)
- Must not edit `src/**`, `docs/spec/**`, `references/**`, or content.

**Test scope**

1. **Route smoke:** `/portfolio/`, `/portfolio/projects/`, `/portfolio/projects/particle-simulation/`, `/portfolio/log/`, `/portfolio/404.html`, `/portfolio/rss.xml`, `/portfolio/sitemap-index.xml`, `/portfolio/robots.txt`.
2. **Content integrity:** name, role, focus/objective, Currently items, project status/stack/repo, case-study headings and 250-400-word body, five PR titles/dates/status, skills without collision detection/graphics, About 120-200 words, contact mailto, no résumé, no fake posts.
3. **Navigation/links:** header/footer/anchors, mobile menu, all internal links under `/portfolio/`, no 404 internal links, external links have `noopener noreferrer`, no broken images.
4. **Design principles:** charcoal/ivory/muted-grey/sage tokens, no gradients/shadows/large radii/boxed project cards, hero grid only on homepage, typography families, 68ch prose, section numbering sequential with log hidden.
5. **Responsive:** 320, 375, 768, 1024, 1440 px; no page-level horizontal scroll; 200% zoom; sticky header 64 px.
6. **Accessibility:** axe on all templates; one h1; landmarks; skip link; keyboard tab order; focus visible; contrast; reduced motion; no-JS content/nav/contact; code blocks focusable; external-link announcements.
7. **Performance:** compressed JS, font, CSS, HTML budgets; no render-blocking third-party; LCP/CLS proxies; no GIF asset.
8. **SEO/feeds:** unique titles/descriptions, canonical, OG/Twitter, JSON-LD, RSS valid empty feed, sitemap excludes drafts/404, robots absolute.
9. **Analytics/privacy:** GoatCounter endpoint `debangshu`, production-only, no cookies/storage, no banner, dashboard link-domain note.
10. **Base path:** assets and links resolve under `/portfolio/`; root-relative leaks fail.

**Tasks**

1. Add Playwright + axe test dependencies and config.
2. Build and serve a production preview under `/portfolio/`.
3. Write the test suite and fixtures.
4. Run the full suite on Chromium, plus Firefox/WebKit if installed.
5. Record pass/fail with screenshots/traces for failures.
6. Do not fix product code. File exact defects in `state.md` with file/route and expected/actual.

**Acceptance criteria**

- [ ] Test suite is committed under `tests/` with scripts.
- [ ] Full suite runs from a clean install.
- [ ] Results map to PRD/Content/UI/Component/Technical acceptance IDs.
- [ ] Any failure is recorded with reproduction steps; no silent skips.
- [ ] No product code changed by the QA agents.
- [ ] `state.md` records the QA result and defects for T14.

**Verification**

```powershell
npm ci
npx playwright install --with-deps chromium
npm run test:e2e
npm run test:a11y
```

**Out of scope:** product fixes, redesign, new features.

---

### T14 — Release QA and launch

**Layer:** Platform
**Goal:** Run the full release gate, fix only release-blocking issues, and launch.
**Vertical outcome:** The live site meets the PRD, content, technical, UI, and component acceptance criteria.

**Blockers**

- T00-T13, T01B, and T14A all `done`.
- T14A QA defects reviewed; only release-blocking fixes remain.
- About copy approved.
- Content frozen.
- GoatCounter dashboard link domain updated to the portfolio URL (manual).
- All external links verified.

**Read before starting**

- All spec acceptance criteria: [`PRD.md`](./spec/PRD.md) §11, `CONTENT_SPEC.md` §16, `TECHNICAL_SPEC.md` §17, `UI_UX_SPEC.md` §13, `COMPONENT_SPEC.md` §13
- [`spec/IMPLEMENTATION_PLAN.md`](./spec/IMPLEMENTATION_PLAN.md) §7 launch checklist
- T14A QA report in [`../state.md`](../state.md)
- [`../state.md`](../state.md)

**Owned files**

- Release fixes only; each fix must stay within its layer or be split into a new ticket

**Tasks**

1. Run the content QA checklist.
2. Run `npm ci`, `npm run typecheck`, `npm run check`, `npm run build`.
3. Run Lighthouse mobile on the deployed URL.
4. Run axe, keyboard, no-JS, 200% zoom, 320 px reflow, reduced motion.
5. Run the browser matrix.
6. Verify all routes, 404, RSS, sitemap, robots, email, and external links.
7. Re-run the T14A suite after fixes and confirm it is green.
8. Add the final favicon, Apple touch icon, and static 1200 × 630 OG image if not already present.
9. Verify analytics endpoint and dashboard link domain.
10. Verify no `[[TODO]]`, no placeholder copy, no broken images.
11. Update `state.md` to `done` and record the final URL.

**Acceptance criteria**

- [ ] PRD AC-01 to AC-12 pass.
- [ ] Content CS-AC-01 to CS-AC-13 pass.
- [ ] Technical TS-AC-01 to TS-AC-17 pass.
- [ ] UI UX-AC-01 to UX-AC-16 pass.
- [ ] Component CP-AC-01 to CP-AC-16 pass.
- [ ] Lighthouse mobile ≥95 in all categories on the live URL.
- [ ] LCP <2.0 s; CLS <0.05; JS ≤10 KB; fonts ≤180 KB; CSS ≤30 KB.
- [ ] No horizontal scroll 320-1920 px.
- [ ] No-JS content, navigation, and contact work.
- [ ] No console errors.
- [ ] Live site matches the reviewed commit.
- [ ] `state.md` is `done` with the launch record.

**Verification**

```powershell
npm ci
npm run typecheck
npm run check
npm run build
```

Then the full launch checklist and live URL checks.

**Out of scope:** new features, redesign, custom domain, additional projects/posts.

---

## 7. Definition of done for every ticket

- [ ] Acceptance criteria met.
- [ ] `npm run typecheck` and `npm run check` pass (after T00).
- [ ] `npm run build` passes.
- [ ] No unrelated files changed.
- [ ] No new dependency without an explicit decision in `state.md`.
- [ ] No `[[TODO]]` or placeholder content in published paths.
- [ ] Frontend tickets checked at 320, 768, and 1440 px.
- [ ] Frontend tickets checked with keyboard focus and no-JS.
- [ ] Data tickets contain no `.astro` UI or CSS.
- [ ] `state.md` updated with status, files, commands, commit, and handoff note.
- [ ] Next ticket marked `ready` if its blockers are now satisfied.

---

## 8. Handoff format

Every completed ticket should leave this in `state.md`:

```text
Txx — <title>
Status: done
Agent/session: <id>
Branch: ticket/Txx-slug
Commit: <sha>
Files changed: <list>
Verification: typecheck PASS, check PASS, build PASS, manual checks PASS
Acceptance: <n>/<n> checked
Notes / deviations: <none or exact>
Next: Tyy is now ready / still blocked on <reason>
```

If blocked:

```text
Txx — <title>
Status: blocked
Reason: <specific blocker>
What was tried: <commands/steps>
What is needed: <exact action or decision>
Files changed so far: <list or none>
Next: do not start dependent tickets
```
