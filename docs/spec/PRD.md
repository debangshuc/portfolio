# Product Requirements Document

**Product:** Personal developer portfolio for Debangshu Chakraborty
**Document version:** 1.0
**Status:** Draft for approval
**Date:** 08 December 2026
**Owner:** Debangshu Chakraborty
**Related documents:** [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [UI_UX_SPEC.md](./UI_UX_SPEC.md), [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md), [COMPONENT_SPEC.md](./COMPONENT_SPEC.md), [CONTENT_SPEC.md](./CONTENT_SPEC.md), [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)

---

## 1. Summary

This document defines a static personal portfolio for a Computer Science Engineering undergraduate whose primary interests are systems programming, low-level computing, algorithms, computer architecture, and operating systems. The site must present an honest picture of someone actively learning and building, not a senior engineer or researcher.

The product is a small, content-driven website with four jobs:

1. Establish identity and technical direction within the first screen.
2. Prove technical thinking through concise project case studies and engineering notes.
3. Make contact trivially accessible, and add a résumé when one exists.
4. Remain cheap to host, fast to load, accessible, and easy to update from Markdown files.

The visual direction is **Dark Technical Editorial**: dark charcoal surfaces, ivory off-white typography, muted grey secondary text, a restrained sage accent, thin rules, a subtle engineering grid in the hero only, and an editorial typographic hierarchy with monospace metadata. The target feeling is a personal engineering notebook combined with a polished professional portfolio.

Six reference images (A-F) were supplied and analysed as inspiration only. Their principles are synthesised in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) §13; no reference layout, copy, logo, imagery, or code is reproduced.

---

## 2. Problem and opportunity

### 2.1 Problem

A student portfolio commonly fails in one of three ways:

- It is a generic landing page with a hero, three icon cards, and a contact form, which says nothing about how the person thinks.
- It is a list of technologies with proficiency bars, which implies measurement that does not exist.
- It is a GitHub dump with no explanation of decisions, trade-offs, or failures.

For a candidate targeting software engineering internships with a systems focus, but open to backend and web roles, the useful signal is not the number of projects. It is whether the person can explain a problem, choose an approach, describe what broke, and reason about constraints.

### 2.2 Opportunity

A small editorial site can outperform a larger generic one by doing three things well:

- Stating a clear technical direction without overclaiming experience.
- Treating project pages as short engineering case studies rather than feature lists.
- Using writing, including short notes, as evidence of curiosity and technical communication.

### 2.3 Constraints that shape the product

- No finished, shipped project exists. One public prototype, Particle Simulation, is available and accurately labelled `prototype`.
- Project metadata, repository links, media, five merged contributions, education details, and contact links have been supplied. The case study and skills list are approved; the About wording and analytics setup are pending.
- The log launches empty by choice; the pipeline remains ready for posts.
- The site must launch within roughly two to four weeks at 8-10 hours per week.
- Six reference images (A-F) were supplied and analysed. They inform principles only; no reference site is copied. Remaining visual refinement is limited to reconciling details, not redesigning after Phase 2.
- There is no backend, no database, and no need for user accounts.

---

## 3. Goals and non-goals

### 3.1 Goals

| ID | Goal | Why it matters |
| --- | --- | --- |
| G1 | Communicate identity, study stage, and technical focus in under 30 seconds. | Recruiters and engineers should not have to infer the person behind the site. |
| G2 | Present real engineering work with decisions, constraints, and outcomes. | Demonstrates thinking, not just output. |
| G3 | Maintain a log for short technical writing, with the pipeline ready before the first post. | Shows curiosity and communication when posts are added; the site is not blocked on writing. |
| G4 | Make email reachable in at most two interactions from any page. | Removes friction from the primary conversion. |
| G5 | Keep the site maintainable by one student with no CMS or backend. | The site must survive coursework and internship applications. |
| G6 | Establish a distinctive, coherent visual language. | Differentiation matters when many student portfolios look identical. |

### 3.2 Non-goals

- Building a general-purpose blog platform, CMS, comments system, or newsletter.
- Presenting the owner as an experienced systems engineer, researcher, or open-source maintainer.
- Inventing projects, metrics, testimonials, awards, contributions, or proficiency levels.
- Supporting a light theme, theme switching, or user accounts.
- Adding a contact form that requires a backend or third-party form service.
- Shipping decorative terminal emulators, fake code windows, animated grids, 3D scenes, or scroll-jacking.
- Search, tag filtering, pagination, or internationalisation in v1.
- Per-page generated social images, analytics dashboards, or A/B testing.
- Achieving a perfect Lighthouse score at the expense of content or readability.

---

## 4. Audience and scenarios

### 4.1 Primary audiences

| Audience | Context | What they need | Success moment |
| --- | --- | --- | --- |
| Internship recruiter or hiring manager | Scanning many candidates, often on mobile, 1-3 minutes per site | Role, focus, evidence of ability, availability if relevant, contact | Can identify the candidate's focus and reach email quickly |
| Software engineer or interviewer | Evaluating technical depth before a conversation | Problem framing, decisions, trade-offs, code quality, repository link | Finds one case study worth discussing in an interview |
| Student or peer | Looking for notes or inspiration | Clear explanations, honest status, references | Reads a log post to the end or follows a repository link |
| The owner | Maintaining the site between coursework and applications | Fast content edits, no build fragility, predictable structure | Adds a project or updates "Currently" in under 15 minutes |

### 4.2 Representative scenarios

**S1 — Recruiter scan.** A recruiter opens the homepage on a phone. Within one screen they see the name, "Computer Science Engineering undergraduate", the systems focus, current status, and a link to projects. They tap Contact, copy the email, and leave.

**S2 — Engineer reads a case study.** An engineer opens a project from the homepage. They see the status, stack, repository link, the problem, the approach, one implementation detail, and what the owner learned. They open the repository to inspect the code.

**S3 — Peer reads a note.** A student arrives from a shared link to a log post. The page is readable without JavaScript, code blocks scroll horizontally, and the RSS link is discoverable.

**S4 — Owner updates the site.** The owner edits one Markdown file, changes the project status, commits, and the site redeploys through GitHub Actions without touching layout code.

---

## 5. Success metrics

Metrics are about product quality, not personal achievement. Every metric must be measurable before launch.

| ID | Metric | Target | Method |
| --- | --- | --- | --- |
| M1 | Launch within the agreed window | Live within 4 weeks of spec approval | Deployment date |
| M2 | Content integrity | 100% of published claims traceable to owner-supplied facts; zero fabricated projects, metrics, contributions, or credentials | Content review checklist in [CONTENT_SPEC.md](./CONTENT_SPEC.md) |
| M3 | Content coverage at launch | At least 1 real project entry; the log may launch empty with its routes and empty state working | Content collection count and route check |
| M4 | Performance | Lighthouse mobile ≥95 in Performance, Accessibility, Best Practices, SEO; LCP <2.0 s on throttled 4G; CLS <0.05 | Lighthouse and WebPageTest |
| M5 | Accessibility | WCAG 2.2 AA; zero critical or serious axe issues; complete keyboard and 200% zoom pass | axe DevTools, manual keyboard test |
| M6 | Payload discipline | ≤10 KB compressed JavaScript; ≤180 KB total font payload; ≤30 KB compressed CSS | Build output and network panel |
| M7 | Contact reachability | Email reachable in ≤2 interactions from any page | Manual path test |
| M8 | Responsiveness | No horizontal scroll at 320, 375, 768, 1024, 1440, 1920 px | Browser QA matrix |
| M9 | Resilience | All content, navigation, and contact links usable with JavaScript disabled | No-JS browser pass |
| M10 | Maintainability | New project published in ≤15 minutes including build and deploy | Timed dry run |
| M11 | Privacy | No cookies, no consent banner, no personal data collection beyond aggregate page views | Network and storage inspection |

**Deliberately excluded metrics:** time on site, bounce rate, scroll depth, conversion funnels. They do not help a personal portfolio and encourage dark patterns.

---

## 6. Scope

### 6.1 Pages and routes (v1)

| Route | Purpose | Priority |
| --- | --- | --- |
| `/` | Identity, current focus, selected projects, latest writing, skills, conditional open source, about, contact | P0 |
| `/projects/` | Complete project list, including in-progress work | P0 |
| `/projects/[slug]/` | Individual case study with engineering decisions and media | P0 |
| `/log/` | Chronological engineering log index | P0 |
| `/log/[slug]/` | Individual log post | P0 |
| `/404.html` | Custom not-found page | P1 |
| `/rss.xml` | RSS feed for the log | P1 |
| `/sitemap-index.xml` | Generated sitemap | P1 |
| `/robots.txt` | Crawler policy and sitemap reference | P1 |
| `/resume.pdf` | Downloadable résumé | Deferred |
| `/og-default.png` | Static social preview image | P1 |

Skills, About, and Contact are homepage sections reached through anchors rather than separate pages. This keeps the site small and gives the homepage a complete narrative. Navigation links from subpages point back to `/#skills`, `/#about`, and `/#contact`.

### 6.2 Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-01 | Homepage renders the sections in this order: Hero, Currently, Projects, Log, Skills, Open source (conditional), About, Contact. | P0 |
| FR-02 | The Projects module adapts to the number and status of real project entries and never renders fabricated placeholder projects. | P0 |
| FR-03 | Project index and detail pages support name, summary, status, stack, repository link, problem, approach, implementation notes, lessons, media, and next steps. | P0 |
| FR-04 | Log index and post pages support title, description, date, tags, reading time, code blocks, RSS, and prev/next navigation. | P0 |
| FR-05 | Skills are grouped by domain and may link to the project or post that demonstrates each skill. No proficiency bars or percentages. | P0 |
| FR-06 | Open source renders only when at least one real contribution is present in site data. | P1 |
| FR-07 | About contains a concise factual narrative and an optional facts list. No invented biography. | P0 |
| FR-08 | Contact uses a plain `mailto:` link plus external profile links; no form. | P0 |
| FR-09 | Global header and footer provide consistent navigation, contact links, RSS, and copyright information. | P0 |
| FR-10 | A custom 404 page provides clear recovery links. | P1 |
| FR-11 | Every page has a unique title, meta description, canonical URL, and social metadata. | P0 |
| FR-12 | Privacy-friendly, cookieless analytics load in production only and never block content. | P2 |
| FR-13 | An optional résumé PDF link is supported but omitted from v1; no broken or "coming soon" link renders. | P2 |
| FR-14 | The "Currently" module shows 2-3 manually maintained items: Building, Learning, Reading. | P0 |
| FR-15 | Sitemap, robots.txt, and RSS are generated at build time. | P1 |

### 6.3 Out of scope for v1

- Contact forms, CAPTCHA, email obfuscation, or a backend.
- Comments, reactions, newsletter signup, or sharing counts.
- Search, filtering, tag archive pages, or pagination. The log is a flat chronological list.
- User accounts, saved themes, or a light mode.
- CMS integration, draft preview deployments, or a writing UI.
- Automatic GitHub contribution fetching. Contributions are curated manually to avoid misrepresentation and runtime dependencies.
- Video, GIFs, or interactive demos embedded in project pages.
- Per-page Open Graph image generation.
- Internationalisation. The site is `en-GB` only.
- Custom cursor effects, parallax, scroll-triggered reveals, or page transitions.

---

## 7. Information architecture

```
Home
├─ Hero
│  ├─ Identity and focus
│  ├─ Objective and actions
│  └─ Meta: Focus / Studying / Status
├─ Currently (Building / Learning / Reading)
├─ 01 Projects
├─ 02 Log
├─ 03 Skills
├─ 04 Open source (conditional)
├─ 05 About
└─ 06 Contact

Projects
├─ Index
└─ Detail

Log
├─ Index
└─ Post

404
RSS / Sitemap / Robots
```

Section numbers are computed from the numbered sections that actually render. If Open source is hidden, About and Contact renumber without gaps.

Navigation labels are fixed for v1: **Projects**, **Log**, **Skills**, **About**, **Contact**. "Projects" is unambiguous for a student; "Log" is editorial and covers short notes as well as longer posts.

---

## 8. Content principles

1. **Truth over polish.** Every project, contribution, date, and technical claim must be real and owned by the author.
2. **Specific over generic.** Replace "passionate about systems" with a concrete activity: what was built, read, measured, or debugged.
3. **Decisions over deliverables.** A case study explains why an approach was chosen, what alternative was rejected, and what broke.
4. **Student signal, not seniority cosplay.** The copy states current study stage and uses "learning", "building", and "experimenting" honestly. It avoids "expert", "production-grade", and invented scale.
5. **Short is a feature.** Project case studies are 250-400 words. Log posts, when written, are 400-800 words. About is 120-200 words. The site is scanned before it is read. The log may launch empty; no placeholder posts.
6. **One voice.** First person, plain English, British spelling, sentence case, no marketing superlatives.
7. **No decorative code.** Code excerpts appear only when they explain a decision. No fake terminal windows or code-as-wallpaper.

The full content contract is in [CONTENT_SPEC.md](./CONTENT_SPEC.md).

---

## 9. Constraints and assumptions

### 9.1 Constraints

| ID | Constraint | Consequence |
| --- | --- | --- |
| C1 | Static hosting on GitHub Pages, initially under a repository subpath. | All internal links and assets must be base-path aware. No server-side rendering or redirects. |
| C2 | Astro with static output; Markdown/MDX content in the repository. | Content is versioned in Git. No CMS, database, or API keys. |
| C3 | One developer, 8-10 hours per week, 2-4 week window. | Scope is deliberately small; optional polish is deferred. |
| C4 | Dark theme only. | One palette, one contrast target, no theme state or light-mode QA. |
| C5 | Minimal JavaScript. | No UI framework, no client routing, no hydration. Interaction works without JS. |
| C6 | Self-hosted fonts. | Font subsetting and licensing are part of the build. No third-party font requests. |
| C7 | No backend. | Contact is `mailto:`. Analytics must be cookieless and client-side only. |
| C8 | Reference images A-F were supplied and analysed as inspiration. | Visual principles are synthesised in the design system; no reference layout, copy, logo, imagery, or code is reproduced. |
| C9 | About wording approval is still pending; GoatCounter site code is supplied. | The build can proceed. The dashboard link domain should be changed from the GitHub profile to the portfolio URL at launch; tracking itself uses the site code. |

### 9.2 Assumptions

| ID | Assumption | Validation |
| --- | --- | --- |
| A1 | A GitHub account and repository are available. | Confirm account and repository name. |
| A2 | Node.js 22 LTS and npm are available locally. | `node --version` during Phase 1. |
| A3 | One real prototype, Particle Simulation, can be described without inventing details. | Confirmed; metadata and approved case study supplied. |
| A4 | The log may launch empty; posts will be added when ready. | Confirmed deferral. |
| A5 | A résumé PDF is not required for v1; one may be added later. | Confirmed deferral. |
| A6 | The owner is comfortable editing Markdown and committing to Git. | Confirmed by chosen content model. |
| A7 | GoatCounter is configured with site code `debangshu`; the dashboard link domain will be updated at launch. | Confirmed; analytics is optional and non-blocking. |
| A8 | The site initially ships at `debangshuc.github.io/portfolio/`; a custom domain is a later configuration change. | Deployment verification. |

---

## 10. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| R1 | Case-study copy or skills approval is not ready by the launch date. | Medium | High | Draft from verified facts and owner answers; one project is the minimum; the log may launch empty; never fake content. |
| R2 | Base-path bugs break navigation or assets on GitHub Pages. | Medium | High | Deploy a bare shell in Phase 1; use a single base-path helper; test the subpath deployment before content work. |
| R3 | Self-hosted font subsetting takes longer than expected. | Medium | Medium | Budget 2 hours; fall back to a single variable font per family; keep system fallbacks. |
| R4 | The design drifts toward generic SaaS styling. | Medium | High | Design system prohibits gradients, glows, large radii, boxed cards, and icon grids; review against the checklist. |
| R5 | Accessibility regressions from low-contrast grey text or small mono labels. | Medium | High | Contrast table and mandatory axe/keyboard checks; secondary text is tested at 5.45:1. |
| R6 | Analytics adds privacy or performance debt. | Low | Medium | Cookieless provider, production-only, deferred, ≤3 KB, no custom events, no banner. |
| R7 | Reference influence drifts into literal copying or style mixing. | Medium | High | Use the A-F synthesis and rejection table in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) §13; review against the "no reference copied" rule; no redesign after Phase 2. |
| R8 | Scope creeps into search, tags, themes, or animations. | Medium | Medium | Explicit non-goals; cut line in the implementation plan. |
| R9 | Content is written in a voice that overclaims experience. | Medium | High | Banned-claims list and review checklist in [CONTENT_SPEC.md](./CONTENT_SPEC.md). |
| R10 | The site becomes stale after launch. | Medium | Medium | Monthly "Currently" review; project status is part of the content model; log is designed for short notes. |

---

## 11. Acceptance criteria

These are the product-level gates. Detailed checks live in the referenced documents.

| ID | Criterion | Verification |
| --- | --- | --- |
| AC-01 | The site builds with `npm run build` and deploys automatically to GitHub Pages on push to `main`. | CI run and live URL. |
| AC-02 | No fabricated content is published. Every project, contribution, date, and technical claim is verifiable or owner-supplied. | Content review against the intake table. |
| AC-03 | Layouts work at 320-1920 px with no horizontal scroll and no overlapping content. | Browser QA matrix. |
| AC-04 | WCAG 2.2 AA: contrast, keyboard access, focus visibility, landmarks, headings, alt text, reduced motion, 200% zoom, 320 px reflow. | axe + manual audit. |
| AC-05 | Lighthouse mobile ≥95 in all four categories; LCP <2.0 s; CLS <0.05; JS ≤10 KB compressed; fonts ≤180 KB. | Lighthouse and build output. |
| AC-06 | All primary routes and section anchors work, including from subpages and under the repository subpath. | Link and navigation test. |
| AC-07 | Every page has a unique title, description, canonical URL, Open Graph metadata, and valid RSS/sitemap output. | View source, feed validator, sitemap check. |
| AC-08 | Content, navigation, and contact are usable with JavaScript disabled. | No-JS pass. |
| AC-09 | Identity, links, and "Currently" content are editable in one site-data file; projects and posts are addable as single Markdown/MDX files. | Timed dry run. |
| AC-10 | Analytics is cookieless, production-only, non-blocking, and requires no consent banner. | Network/storage inspection. |
| AC-11 | Visual output follows the tokens, type scale, spacing, component rules, and A-F reference synthesis in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), with no literal copying of a reference site. | Design review checklist and reference no-copy review. |
| AC-12 | Supported browsers render without layout breakage or console errors. | Browser matrix. |

---

## 12. Open questions and required input

The site cannot be fully populated without the following. Each item is tracked in [CONTENT_SPEC.md](./CONTENT_SPEC.md) §13 and §17.

| ID | Input needed | Blocks | Status |
| --- | --- | --- | --- |
| Q1 | Exact degree title, university, current year, expected graduation | About, hero meta, JSON-LD | Supplied |
| Q2 | Public email address | Contact, footer, metadata | Supplied |
| Q3 | GitHub profile URL and repository name | Links, deployment, source link | Supplied |
| Q4 | LinkedIn URL | Contact and footer | Supplied |
| Q5 | Résumé PDF | Hero, contact, footer | Deferred; omitted from v1 |
| Q6 | Project name, summary, stack, status, repository visibility, problem, approach, implementation notes, lessons, next steps, media | Projects section and case study | Approved; see CONTENT_SPEC §17.11 |
| Q7 | Two or three log post topics, titles, dates, and drafts | Log at launch | Deferred; log launches empty |
| Q8 | Building / Learning / Reading items, each ≤90 characters | Currently | Supplied |
| Q9 | Defensible skills list and evidence links | Skills | Approved with collision detection removed |
| Q10 | Any real open-source contributions (PRs, issues, docs) | Open source section | Supplied: five merged PRs |
| Q11 | Reference images A-F | Visual refinement only | Supplied and analysed |
| Q12 | Analytics account/site code | Phase 4 | Supplied: GoatCounter site code `debangshu`; update link domain at launch |
| Q13 | Custom domain, if any | Later; base-path setup must be ready | Subpath confirmed |
| Q14 | Confirmation of British English and "Open to software engineering internships" wording | All copy | Assumed; confirm at copy review |

Until these are supplied, the specifications use bracketed placeholders such as `[[TODO: university]]`. A build-time check must fail if any `[[TODO` marker remains in content or site data before launch.

---

## 13. Decision log

| ID | Decision | Rationale |
| --- | --- | --- |
| D1 | Astro, static output, npm, TypeScript | Content-first, zero framework runtime, first-class Markdown/MDX and image handling. |
| D2 | GitHub Pages via GitHub Actions | Free, permanent, custom-domain ready, demonstrates a real deploy workflow. |
| D3 | Hybrid project model: homepage selection + dedicated project pages | Keeps the homepage scannable while allowing depth. |
| D4 | Markdown/MDX in the repository; no CMS | Versioned, portable, no external service, easy to review. |
| D5 | Adaptive Projects module for a zero-shipped-project launch | Honest presentation with one real in-progress project; upgrades automatically as work ships. |
| D6 | Sections: Projects / Log / Skills / About / Contact | Clear for a student audience; "Log" covers notes and longer writing. |
| D7 | Dark theme only | Matches the identity and halves visual QA. |
| D8 | Self-hosted WOFF2 subsets for Space Grotesk, Inter, IBM Plex Mono | Privacy, performance, and typographic control. |
| D9 | Grid in hero only; sparse sage accent | Distinctive without competing with reading. |
| D10 | No boxed project cards; rule-separated editorial entries | Scales from one project to many and avoids empty-card grids. |
| D11 | Hover and focus transitions only | Calm, fast, and reduced-motion friendly. |
| D12 | Plain `mailto:` contact | No backend, no spam surface, no JS dependency. |
| D13 | Cookieless analytics, no banner | Useful aggregate signal without privacy debt. |
| D14 | Strict quality budgets | Makes performance and accessibility verifiable, not aspirational. |
| D15 | 250-400 word case studies | Enough to show judgement without a large writing burden. |
| D16 | Screenshots plus hand-authored SVG diagrams; no video | Credible evidence with low weight and good accessibility. |
| D17 | 404, sitemap, RSS, static OG image in v1 | Baseline professional polish; no `/uses`, `/colophon`, or `/now`. |
| D18 | British English, sentence case | Consistent with the owner's written usage and the editorial tone. |
| D19 | Synthesise references A-F by principle: technical grid, Swiss grid discipline, type-led identity, structured information, minimal index, restrained mono | Produces one coherent system instead of a collage of conflicting styles. |
| D20 | Do not reproduce any reference; keep charcoal, ivory, muted grey, and sage; target "engineering notebook + professional portfolio" | References are inspiration, not templates; the site must feel like one product. |
| D21 | Log launches empty, with routes, schema, RSS, sitemap, and empty state intact | Owner will add posts when ready; no rushed or fabricated entries |
| D22 | Résumé omitted from v1, with an optional slot retained | No PDF yet; a broken or "coming soon" résumé link would be worse than none |
| D23 | Particle Simulation is the first project entry, status `prototype`, public | It is real, public, and demonstrates C, collision detection, and physics; no shipped project exists yet |

---

## 14. Document map

| Document | Owns |
| --- | --- |
| [PRD.md](./PRD.md) | Problem, goals, scope, success metrics, risks, launch gates |
| [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) | Colour, type, spacing, borders, grid, motion, interaction, visual QA |
| [UI_UX_SPEC.md](./UI_UX_SPEC.md) | Page structure, hierarchy, responsive behaviour, interaction details |
| [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md) | Stack, architecture, routing, content model, performance, deployment |
| [COMPONENT_SPEC.md](./COMPONENT_SPEC.md) | Component inventory, props, states, accessibility, relationships |
| [CONTENT_SPEC.md](./CONTENT_SPEC.md) | Voice, templates, field limits, missing input, content QA |
| [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) | Phases, tasks, acceptance criteria, cut line, launch checklist |
| [../IMPLEMENTATION_PLAN.md](../IMPLEMENTATION_PLAN.md) | Ticket-level execution plan, dependencies, ticket acceptance criteria |
| [../../state.md](../../state.md) | Live implementation ledger; read first by every agent |

If documents disagree, the PRD wins on scope, the DESIGN_SYSTEM wins on visual values, the TECHNICAL_SPEC wins on implementation constraints, and the CONTENT_SPEC wins on copy. Conflicts must be resolved and all affected documents updated in the same change.
