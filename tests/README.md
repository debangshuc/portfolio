# Independent QA suite (T14A)

Playwright + axe, run against the production Astro build served from the GitHub
Pages subpath.

## Run

```powershell
npm ci
npx playwright install chromium
npm run test:e2e     # all tests
npm run test:a11y    # axe/accessibility subset
```

The Playwright `webServer` rebuilds with `BASE_PATH=/portfolio`,
`SITE_URL=https://debangshuc.github.io` and
`PUBLIC_GOATCOUNTER_SITE=debangshu`, then serves
`http://127.0.0.1:4321/portfolio/`. No product code is modified.

## Layout

| File | Scope |
| --- | --- |
| `routes.spec.ts` | Route smoke, 404 status/custom page/noindex, content types |
| `content.spec.ts` | Identity, hero, Currently, project/case study, PRs, skills, About, contact, empty log, no fake posts |
| `links.spec.ts` | Internal links, anchors, assets, base-path leaks, external-link safety |
| `design.spec.ts` | Tokens, type families, flat surfaces, radii, editorial rows, hero grid, section numbering, prose measure |
| `responsive.spec.ts` | 320-1440 px, sticky 64 px header, mobile disclosure, desktop nav, stacked rows, zoom proxy |
| `a11y.spec.ts` | axe WCAG 2.0/2.1/2.2 A/AA, landmarks, h1, heading order, skip link, focus, keyboard order, reduced motion, code blocks |
| `no-js.spec.ts` | Content, navigation, native mobile menu, contact and 404 without JavaScript |
| `seo.spec.ts` | Titles, descriptions, canonical/OG/Twitter, JSON-LD, RSS, robots, sitemap |
| `analytics.spec.ts` | One production GoatCounter script, endpoint, async, no cookies/storage/consent UI |
| `performance.spec.ts` | JS/font/CSS/HTML budgets, image weight, no GIF, no render-blocking third party |

## Acceptance mapping

- PRD: AC-02, AC-03, AC-04, AC-06, AC-07, AC-08, AC-10, AC-11
- Content: CS-AC-01/02/03/05/06/08/09/10/12/13
- UI: UX-AC-01/02/03/04/06/07/08/09/10/12/13/14/15/16
- Component: CP-AC-03/04/05/06/07/08/09/13/14/16
- Technical: TS-AC-03/05/06/07/09/10/11/12/13/14/16/17

## Notes and limits

- The site is audited in its production build only; "analytics absent when
  unconfigured" and Lighthouse ≥95 are release-gate checks (T14), not rerun
  here. Lighthouse is not installed by this suite.
- Third-party analytics is stubbed during tests so the audit measures first-party
  markup/storage, not the GoatCounter CDN.
- Code-block focusability is asserted only if code blocks exist; the launch site
  has none.
- Firefox/WebKit are not installed; the suite runs Chromium. Add projects in
  `playwright.config.ts` after `npx playwright install firefox webkit`.
