# Implementation Plan

**Product:** Debangshu Chakraborty portfolio
**Document version:** 1.0
**Status:** Draft for approval
**Date:** 08 December 2026
**Related documents:** [PRD.md](./PRD.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [UI_UX_SPEC.md](./UI_UX_SPEC.md), [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md), [COMPONENT_SPEC.md](./COMPONENT_SPEC.md), [CONTENT_SPEC.md](./CONTENT_SPEC.md)

> **Execution notice:** This document defines the phased strategy and acceptance gates. The ticket-level execution plan is [`../IMPLEMENTATION_PLAN.md`](../IMPLEMENTATION_PLAN.md), and the live ledger every agent must read first is [`../../state.md`](../../state.md). Do not infer ticket status from this file.

---

## 1. Planning assumptions

| Assumption | Value |
| --- | --- |
| Working capacity | 8-10 hours per week |
| Target launch | Within 2-4 weeks of spec approval |
| Total build effort | 30-34 hours |
| Total content effort | 4-6 hours, written in parallel |
| Total effort | 34-40 hours |
| Team | One developer/author |
| Stack | Astro, static output, npm, GitHub Pages |
| Design references | A-F supplied and synthesised in the design system |
| Content readiness | Identity, project metadata, Currently, contributions, case study, and skills supplied/approved; About wording pending |

At 9 hours per week, 34-40 hours is roughly four weeks. If capacity drops to 8 hours, either extend to five weeks or use the cut line in §5. Do not compress by skipping accessibility, content accuracy, or deployment validation.

---

## 2. Delivery principles

1. **Content first, layout second.** The project and log facts determine the real page shapes. Do not design around imaginary projects.
2. **Deploy early.** A bare shell is deployed in Phase 1 to validate the GitHub Pages subpath before content work.
3. **Vertical slices.** Each phase produces a usable page or route, not an isolated layer.
4. **No fabricated placeholders.** `[[TODO]]` markers are allowed during development and must block launch.
5. **Quality gates are part of the phase.** Accessibility, performance, and responsiveness are not deferred to a final cleanup.
6. **One decision, one document.** If implementation deviates from a spec, update the spec and the PRD decision log in the same change.

---

## 3. Phase overview

| Phase | Focus | Effort | Depends on | Output |
| --- | --- | --- | --- | --- |
| 0 | Inputs and setup | 2 h | Spec approval | Repository, confirmed content plan |
| 1 | Foundation and deployed shell | 6 h | Phase 0 | Live shell at the GitHub Pages base path |
| 2 | Homepage | 7 h | Phase 1 + core content | Complete homepage with real content |
| 3 | Content routes | 8 h | Phase 2 | Project and log pages, RSS, sitemap, 404 |
| 4 | Quality | 5 h | Phase 3 | Accessibility, performance, browser QA |
| 5 | Launch | 3 h | Phase 4 + content freeze | Public site and post-launch verification |

Total build: 31 hours. Content writing runs alongside Phases 0-5, approximately 6-8 hours.

---

## 4. Phases

### Phase 0 — Inputs and setup (2 hours)

**Goal:** Remove content ambiguity and create the project foundation.

**Tasks**

1. Review and approve the seven specification documents.
2. Fill the content inventory in [CONTENT_SPEC.md](./CONTENT_SPEC.md) §13, or mark each item as pending.
3. Confirm the minimum launch content: one project, optional log, About, skills, Currently, contact details. Résumé is deferred.
4. Confirm the repository name and GitHub account.
5. Initialise Git and the `portfolio` repository.
6. Add `.gitignore`, `.nvmrc` (Node 22), and a minimal `README.md`.
7. Verify Node 22 and npm are installed.
8. Review the supplied reference set A-F against [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) §13. Confirm the adopted and rejected principles. Do not redesign after Phase 2; references are inspiration, not templates.
9. Confirm the GoatCounter site code `debangshu`; the dashboard link domain can stay on the GitHub profile until launch.

**Deliverables**

- Approved specs.
- Content intake table with statuses.
- Empty repository with initial commit.
- Node/npm verified.

**Exit criteria**

- [ ] Every launch-critical content item is either supplied or explicitly marked as blocking.
- [ ] Repository exists and is accessible.
- [ ] Node 22 is available.
- [ ] Reference review recorded: A-F principles accepted/rejected, no literal copying.

**Risks**

- Case-study answers or skills approval are unavailable. Do not proceed with invented content; keep the project page as a draft and delay launch rather than filling it with generic copy.

---

### Phase 1 — Foundation and deployed shell (6 hours)

**Goal:** A deployed, accessible shell with the visual system in place, before any content pages are built.

**Tasks**

1. Scaffold Astro with TypeScript strict mode and npm.
2. Configure `astro.config.mjs`:
   - static output
   - `site` and `base` from environment variables
   - `trailingSlash: 'always'`
   - directory build format
   - HTML compression
   - official `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`
3. Add path aliases for components, data, layouts, styles, and assets.
4. Implement design tokens:
   - colour, type, spacing, radii, motion, layout
   - font faces and fallbacks
5. Add reset and global styles:
   - body, headings, links, selection, focus ring
   - `.container`, `.prose`, `.visually-hidden`
   - skip link
6. Implement the shell:
   - `BaseLayout`
   - `BaseHead`
   - `SkipLink`
   - `Header`
   - `NavLinks`
   - `MobileMenu`
   - `Footer`
   - `Icon`
7. Create the initial `site.ts` with placeholder `[[TODO]]` values.
8. Create the GitHub Actions workflow and deploy a one-page shell.
9. Verify:
   - fonts load from self-hosted files
   - the site works at `/portfolio/`
   - deep links and assets resolve
   - no console errors
   - skip link and keyboard navigation work

**Deliverables**

- Deployed shell URL.
- Token and shell components.
- CI/CD pipeline.

**Exit criteria**

- [ ] `npm run build` succeeds.
- [ ] GitHub Actions deploys on push to `main`.
- [ ] Shell loads at `https://debangshuc.github.io/portfolio/`.
- [ ] Fonts load with no 404s.
- [ ] Navigation works at desktop and mobile widths.
- [ ] Mobile menu works without JavaScript.
- [ ] Skip link is the first focusable element.
- [ ] No horizontal scroll at 320 px.

**Notes**

- Do not start the homepage until the subpath deployment is proven. Base-path bugs are the highest-risk technical failure.
- If font subsetting takes longer than two hours, fall back to fewer weights and keep the system stack; do not switch to a font CDN.

---

### Phase 2 — Homepage (7 hours)

**Goal:** A complete, responsive homepage using real content.

**Tasks**

1. Implement `Section`, `SectionHeader`, `PageHeader` (for later), and section numbering.
2. Implement the hero:
   - `Hero`
   - `HeroGrid`
   - `MetaList`
   - `HeroActions` or inline actions
3. Implement `Currently`.
4. Implement project components:
   - `ProjectList`
   - `ProjectEntry`
   - `StatusBadge`
   - `TechList`
5. Implement log components:
   - `LogList`
   - `LogEntry`
   - `DateText`
   - `TagList`
6. Implement `Skills`, `About`, `FactsList`, and `Contact`.
7. Implement `ArrowLink` and `EmptyState` where needed.
8. Wire the homepage to `site.ts` and to content collections (at least one real project; the log may be empty).
9. Implement the adaptive project rules:
   - 0 projects: section hidden
   - 1 project: one full row
   - 2-3: multiple rows
   - >3: limit plus "All projects"
10. Implement conditional rendering for Currently, Log, Skills, and Open source.
11. Test at 320, 375, 768, 1024, and 1440 px.
12. Run a first axe and keyboard pass.

**Deliverables**

- Complete homepage.
- All homepage components.
- Real content in the primary sections (or clearly marked TODO for non-blocking content).

**Exit criteria**

- [ ] Homepage section order is correct.
- [ ] Section numbers are gap-free when optional sections are hidden.
- [ ] Hero has one `h1`, two-line name on desktop, and no image.
- [ ] Projects module follows the adaptive rules.
- [ ] Status labels are visible and accurate.
- [ ] Log shows the latest posts when present, or the homepage Log section is hidden when the collection is empty.
- [ ] Skills are grouped and evidence links work.
- [ ] About is 120-200 words and factual.
- [ ] Contact is a working `mailto:` with visible address.
- [ ] No fabricated content.
- [ ] No horizontal scroll at 320 px.
- [ ] Keyboard order is logical and focus is visible.

---

### Phase 3 — Content routes and content integration (8 hours)

**Goal:** Every route, content type, and metadata surface is complete.

**Tasks**

1. Implement `src/content.config.ts` with Zod schemas for projects and log posts.
2. Implement content helpers:
   - visible project and post filtering
   - sorting
   - neighbours
   - reading time
3. Implement `/projects/`:
   - page header
   - full list
   - empty state
4. Implement `/projects/[slug]/`:
   - breadcrumb
   - project header and metadata
   - `Prose` body
   - `Figure` support in MDX
   - repository states
   - prev/next
5. Implement `/log/`:
   - page header
   - full list with descriptions
   - empty state
6. Implement `/log/[slug]/`:
   - post header
   - reading time
   - tags
   - prose and code blocks
   - prev/next
7. Implement `/404.html`.
8. Implement `rss.xml.ts`, `robots.txt.ts`, and sitemap integration.
9. Implement `BaseHead` metadata:
   - unique titles and descriptions
   - canonical URLs
   - Open Graph and Twitter
   - JSON-LD Person and BlogPosting
10. Add the static OG image and favicon. Do not add a résumé file in v1.
11. Add the `check:content` script for `[[TODO]]` markers and basic length checks.
12. Integrate the final content drafts produced in parallel (content-writing hours are tracked separately):
    - integrate the approved project case study (250-400 words)
    - confirm the empty log state and leave post writing for after launch
    - finalise About, skills, and Currently
13. Verify:
    - drafts are excluded everywhere
    - deep links work
    - RSS validates
    - sitemap has no drafts or 404
    - base path is correct in metadata and assets

**Deliverables**

- All routes.
- Content schema and helpers.
- RSS, sitemap, robots, 404.
- Metadata and structured data.
- Launch-ready project and content routes, with the log allowed to be empty.

**Exit criteria**

- [ ] `npm run build` succeeds from a clean checkout.
- [ ] Invalid frontmatter fails the build.
- [ ] Drafts are absent from routes, indexes, RSS, sitemap, and prev/next.
- [ ] Project detail has the required sections and 250-400 words.
- [ ] Log index renders the empty state; when posts exist, each is 300-1,200 words with correct dates.
- [ ] Code blocks highlight at build time and scroll horizontally.
- [ ] Figures have alt text, captions, and explicit dimensions.
- [ ] 404 renders with correct assets.
- [ ] RSS validates.
- [ ] Sitemap contains all public routes and no drafts.
- [ ] Canonical, OG, and Twitter URLs are absolute and base-aware.
- [ ] No `[[TODO]]` markers remain in launch content.

---

### Phase 4 — Quality (5 hours)

**Goal:** Meet the accessibility, performance, and resilience budgets before launch.

**Tasks**

1. Accessibility audit:
   - axe on every template
   - keyboard pass
   - focus visibility
   - heading outline
   - landmarks and skip link
   - screen reader smoke test
   - 200% zoom
   - reduced motion
   - forced colours spot check
2. Performance audit:
   - Lighthouse mobile and desktop on the deployed URL
   - LCP, CLS, INP proxies
   - JS, CSS, font, and HTML payload
   - image compression and responsive sizes
   - no render-blocking third-party requests
3. No-JS pass:
   - content readable
   - navigation usable
   - mobile menu operable
   - email link works
4. Browser matrix:
   - Chrome/Edge
   - Firefox
   - Safari 16.4+ or WebKit equivalent
   - iOS Safari if available
   - Android Chrome if available
5. Analytics:
   - set `PUBLIC_GOATCOUNTER_SITE=debangshu`; if setup is unavailable, skip it without blocking launch
   - verify cookieless behaviour and non-blocking load
   - confirm no banner is needed in the owner's jurisdiction
6. Fix all critical and serious issues. Re-run the audits.

**Deliverables**

- Audit results.
- Fixed issues.
- Recorded performance numbers.

**Exit criteria**

- [ ] Lighthouse mobile ≥95 in all four categories on the deployed URL.
- [ ] LCP <2.0 s; CLS <0.05; JS ≤10 KB; fonts ≤180 KB; CSS ≤30 KB.
- [ ] axe: zero critical or serious issues.
- [ ] Full keyboard pass on all templates.
- [ ] 200% zoom and 320 px reflow pass.
- [ ] Reduced motion produces no transitions or transforms.
- [ ] Site is fully usable with JavaScript disabled.
- [ ] No console errors in supported browsers.
- [ ] Analytics loads only in production and only when configured.

---

### Phase 5 — Launch (3 hours)

**Goal:** Freeze content, verify every launch gate, and publish.

**Tasks**

1. Content freeze and proofread:
   - British English
   - no banned words
   - status accuracy
   - dates and links
   - alt text and captions
2. Run the content QA checklist in [CONTENT_SPEC.md](./CONTENT_SPEC.md) §14.
3. Confirm all `[[TODO]]` markers are removed.
4. Verify every external link, repository link, and email address. There is no résumé link in v1.
5. Confirm the log empty state and that no résumé or placeholder post link renders.
6. Confirm the OG image, favicon, and Apple touch icon.
7. Run the launch checklist in §7.
8. Deploy to `main`.
9. Verify the live site:
   - homepage
   - projects index
   - project detail
   - log index
   - log post
   - 404
   - RSS
   - sitemap
   - deep links under the base path
10. Record final Lighthouse results and the deployment URL.
11. Add the site link to your profiles.

**Deliverables**

- Public site.
- Final audit record.
- Updated README with deployment instructions.

**Exit criteria**

- [ ] All PRD acceptance criteria AC-01 to AC-12 pass.
- [ ] All content acceptance criteria pass.
- [ ] The live site matches the deployed commit.
- [ ] The owner can update content without developer help.

---

## 5. Cut line

If time runs short, protect the core and defer the rest. Do not cut accessibility, content accuracy, or deployment verification.

### Must ship

- Homepage: hero, Currently, one real project, skills, About, contact. The log is optional.
- `/projects/` and `/projects/[slug]/`.
- `/log/` and `/log/[slug]/`.
- Responsive layouts at 320-1920 px.
- WCAG 2.2 AA.
- Performance budgets.
- 404, RSS, sitemap, robots.
- Unique titles, descriptions, canonical URLs.
- Working email and profile links.
- GitHub Pages deployment.

### May defer

- Open source section with the five verified merged PRs.
- Custom domain.
- Per-page OG images.
- Additional projects and posts.
- Résumé PDF, when one exists.
- `/uses`, `/colophon`, `/now`.
- Tag filtering, search, pagination.
- Copy-to-clipboard, lightbox, code copy buttons.
- Prettier or linting setup.
- Print styles.
- Extra diagrams beyond one per project.
- Analytics, if the privacy review is unresolved.

### Must not cut

- Content accuracy and status honesty.
- Alt text and captions.
- Keyboard access and focus visibility.
- Contrast.
- No-JS functionality.
- Base-path verification.
- Build and deploy checks.
- 404 and metadata.

---

## 6. Risk register

| ID | Risk | Likelihood | Impact | Mitigation | Trigger |
| --- | --- | --- | --- | --- | --- |
| IP-R1 | About copy approval arrives late | Low | Medium | Use the revised draft; delay launch rather than invent | Phase 0 content sign-off incomplete |
| IP-R2 | Base-path bugs | Medium | High | Deploy shell in Phase 1; one URL helper; test deep links | Shell deploy fails |
| IP-R3 | Font subsetting takes too long | Medium | Medium | Two-hour cap; reduce weights; keep system fallbacks | Phase 1 overruns by >1 h |
| IP-R4 | Scope creep into search/tags/themes | Medium | Medium | Cut line; non-goals; require a decision record | New feature request |
| IP-R5 | Lighthouse misses due to images or fonts | Medium | Medium | Compress images, subset fonts, measure early in Phase 2 | Score <95 |
| IP-R6 | Accessibility issues found late | Medium | High | First axe pass in Phase 2; fix in-phase | Serious axe issue |
| IP-R7 | Reference influence drifts into literal copying or style mixing | Medium | High | Apply the A-F synthesis and rejection table; review against the no-copy rule; no redesign after Phase 2 | Visual review shows a direct copy or conflicting styles |
| IP-R8 | Analytics privacy concern | Low | Medium | Omit analytics if unresolved; site works without it | Jurisdiction unclear |
| IP-R9 | Safari/WebKit untested | Medium | Medium | Test on a borrowed device, BrowserStack trial, or document the gap | No Apple device |
| IP-R10 | GitHub Actions permissions or Pages config | Low | High | Follow the official Pages workflow; verify repository settings | Deploy fails |

---

## 7. Launch checklist

### Content

- [ ] One real project with accurate status and a public/private repository decision.
- [ ] Log may be empty; `/log/` empty state works, homepage Log section is hidden, and RSS is a valid empty feed.
- [ ] About, 120-200 words, factual, no life story.
- [ ] Skills, at least two groups, no proficiency claims.
- [ ] Currently, 2-3 items, each ≤90 characters.
- [ ] Five merged PRs listed with correct titles, dates, and URLs.
- [ ] Contact email and links confirmed.
- [ ] Résumé omitted; no broken or "coming soon" link.
- [ ] No `[[TODO]]` markers.
- [ ] No banned language.
- [ ] British English and sentence case.
- [ ] Dates consistent.
- [ ] All alt text and captions present.
- [ ] No private data in copy or screenshots.

### Build and deployment

- [ ] `npm ci` succeeds.
- [ ] `npm run check` succeeds.
- [ ] `npm run build` succeeds.
- [ ] Content check passes.
- [ ] GitHub Actions deploys from `main`.
- [ ] Site loads at the subpath.
- [ ] Deep links load directly.
- [ ] 404 loads with correct assets.
- [ ] No console errors.
- [ ] No mixed content.

### Navigation and links

- [ ] Header, mobile menu, and footer links work.
- [ ] Project and log indexes link correctly.
- [ ] Prev/next links work.
- [ ] External links resolve and announce a new tab.
- [ ] Email link opens the mail client.
- [ ] No résumé link renders while no PDF exists.
- [ ] RSS and sitemap URLs resolve.

### SEO

- [ ] Unique title and description on every page.
- [ ] Canonical URLs correct.
- [ ] Open Graph and Twitter metadata correct.
- [ ] JSON-LD valid.
- [ ] `robots.txt` references the sitemap.
- [ ] Sitemap has no drafts or 404.
- [ ] OG image is 1200 × 630 and readable.

### Accessibility

- [ ] axe: zero critical/serious.
- [ ] Keyboard pass on all templates.
- [ ] Focus visible everywhere.
- [ ] Skip link works.
- [ ] Heading order correct.
- [ ] Contrast passes.
- [ ] 200% zoom pass.
- [ ] 320 px reflow pass.
- [ ] Reduced motion pass.
- [ ] Screen reader smoke test.
- [ ] No-JS pass.

### Performance

- [ ] Lighthouse mobile ≥95 in all categories.
- [ ] LCP <2.0 s.
- [ ] CLS <0.05.
- [ ] JS ≤10 KB.
- [ ] Fonts ≤180 KB.
- [ ] CSS ≤30 KB per page.
- [ ] No render-blocking third-party requests.
- [ ] Images compressed and lazy below the fold.

### Privacy and security

- [ ] No cookies or first-party storage.
- [ ] Analytics production-only and cookieless.
- [ ] `PUBLIC_GOATCOUNTER_SITE=debangshu`; dashboard link domain changed to the portfolio URL.
- [ ] No secrets in the repository.
- [ ] External links use `noopener noreferrer`.
- [ ] Any résumé added later contains no unintended private data.

### Final

- [ ] Reference synthesis A-F applied; no reference layout, copy, logo, image, or component copied.
- [ ] Live site matches the reviewed commit.
- [ ] Owner has the deployment URL.
- [ ] Owner can add a project and post without help.
- [ ] Specs and README reflect the final implementation.

---

## 8. QA matrix

### 8.1 Pages

| Page | Desktop | Tablet | Mobile | No-JS | Keyboard |
| --- | --- | --- | --- | --- | --- |
| Home | Required | Required | Required | Required | Required |
| Projects index | Required | Required | Required | Required | Required |
| Project detail | Required | Required | Required | Required | Required |
| Log index | Required | Required | Required | Required | Required |
| Log post (when present) | Required | Required | Required | Required | Required |
| 404 | Required | Required | Required | Required | Required |

### 8.2 Viewports

- 320 × 568
- 375 × 667
- 768 × 1024
- 1024 × 768
- 1440 × 900
- 1920 × 1080

### 8.3 Browsers

| Browser | Minimum | Notes |
| --- | --- | --- |
| Chrome | Last two | Primary development |
| Edge | Last two | Chromium |
| Firefox | Last two | Check font rendering and `<details>` |
| Safari macOS | 16.4+ | Check sticky header, backdrop, font smoothing |
| iOS Safari | 16.4+ | Check viewport height, target sizes |
| Android Chrome | Last two | Check font loading and scroll |

If Safari hardware is unavailable, use a reputable remote testing service for one pass and record the limitation. Do not claim Safari verification without testing.

### 8.4 States

- Default, hover, focus-visible, active/pressed.
- Mobile menu open/closed.
- Empty projects, empty log, no contributions.
- Missing repository, private repository.
- Long title, long summary, six stack items.
- Reduced motion.
- Fonts blocked.
- JavaScript disabled.
- 200% zoom.
- Forced colours.

---

## 9. Traceability

| PRD goal | Primary requirement | Specification | Acceptance |
| --- | --- | --- | --- |
| G1 Identity and focus | FR-01, FR-14 | UI_UX §3.2-3.3, DESIGN_SYSTEM §4 | AC-11, UX-AC-01, UX-AC-02 |
| G2 Engineering evidence | FR-02, FR-03 | UI_UX §3.4, §5; CONTENT_SPEC §6 | AC-02, UX-AC-03, UX-AC-04, CS-AC-03 |
| G3 Technical writing | FR-04 | UI_UX §3.5, §6, §7; CONTENT_SPEC §7 | CS-AC-04, TS-AC-09 |
| G4 Contact | FR-08, FR-13 | UI_UX §3.9; DESIGN_SYSTEM §10.10 | M7, UX-AC-09 |
| G5 Maintainability | FR-05, FR-15; NFR-05 | TECHNICAL_SPEC §5, §15 | AC-09, TS-AC-05, TS-AC-15 |
| G6 Distinctive design | All visual requirements | DESIGN_SYSTEM §2-§10 | AC-11, CP-AC-05, CP-AC-15 |
| Quality | NFR-01 to NFR-04 | TECHNICAL_SPEC §10-§12 | AC-03, AC-04, AC-05, AC-08 |
| Trust | NFR-06, content policy | CONTENT_SPEC §4 | AC-02, CS-AC-01, CS-AC-02 |

---

## 10. Definition of done

The project is done for v1 when:

1. All seven specifications are approved and consistent.
2. The site is deployed at the target GitHub Pages URL.
3. All PRD acceptance criteria AC-01 to AC-12 pass.
4. All content acceptance criteria CS-AC-01 to CS-AC-12 pass.
5. All technical acceptance criteria TS-AC-01 to TS-AC-15 pass.
6. All component acceptance criteria CP-AC-01 to CP-AC-15 pass.
7. All UI acceptance criteria UX-AC-01 to UX-AC-14 pass.
8. The owner can add a project or post in under 15 minutes.
9. The README documents local development, content authoring, and deployment.
10. No `[[TODO]]` markers remain in published content or site data.

---

## 11. Post-launch backlog

Ordered by value, not commitment:

1. Add a second and third project case study as work matures.
2. Add future open-source contributions as they are merged.
3. Publish one log post per month, or when a project produces a useful note.
4. Migrate to a custom domain.
5. Add per-page Open Graph images if sharing becomes important.
6. Improve architecture diagrams.
7. Review "Currently" monthly.
8. Update dependencies monthly and re-run audits.
9. Consider tag pages only after 12+ posts.
10. Consider a `/uses` page only if it would be genuinely useful.
11. Consider a light theme only if there is a demonstrated need; it is currently a non-goal.
12. Add print styles only if readers ask for them.

Do not add search, comments, newsletters, a CMS, or a contact form without a new product decision. None of them are required for the internship goal.

---

## 12. Change control

- A change to scope updates [PRD.md](./PRD.md) and the decision log.
- A change to a colour, type, spacing, or interaction token updates [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) and all affected component specs.
- A change to a route, schema, or deployment setting updates [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md).
- A change to copy limits or templates updates [CONTENT_SPEC.md](./CONTENT_SPEC.md).
- A change to phase order, effort, or launch criteria updates this document.
- Implementation must not silently diverge from the specs. If reality forces a deviation, document it before merging.
