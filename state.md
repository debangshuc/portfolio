# Implementation State Ledger

> **STOP — read this file first.**
>
> This is the live source of truth for implementation progress. Any agent joining this repository, in this session or a new one, must read this file before reading code, claiming a ticket, or editing files. Do not rely on memory, chat history, or the plan’s initial status table.

**Project:** Debangshu Chakraborty portfolio
**Plan:** [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md)
**Specs:** [`docs/spec/`](docs/spec/)
**Last updated:** 08 December 2026
**Current phase:** Foundation
**Current ticket:** **T03 — Design tokens, fonts, app shell**
**Application code:** T00-T04 complete
**Repository:** `debangshuc/portfolio` (remote exists)
**Production URL:** `https://debangshuc.github.io/portfolio/` (live; T01B done)

---

## 1. Read order for every agent

1. This file, completely.
2. The ticket in [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) §6.
3. Every spec listed in that ticket’s **Read before starting**.
4. Existing files owned by that ticket.
5. For frontend tickets: [`docs/spec/DESIGN_SYSTEM.md`](docs/spec/DESIGN_SYSTEM.md) §13 and the six images in `references/`.
6. Only then claim the ticket.

If any of those steps is skipped, the ticket is not ready to start.

---

## 2. Current status

| Item | State |
| --- | --- |
| Specification set | Complete; implementation-ready |
| Content approval | Case study approved; skills approved; About wording pending final approval |
| Reference images | A-F supplied and analysed |
| GoatCounter | Site code `debangshu`; dashboard `https://debangshu.goatcounter.com/` |
| Deployment | Live: https://debangshuc.github.io/portfolio/ (T01B) |
| Project scaffold | Complete (T00) |
| Application code | T00-T04 complete |
| Next action | Integrate T03; then T05 |

### 2.1 Ticket status legend

| Status | Meaning |
| --- | --- |
| `blocked` | Dependencies or decisions are missing. Do not start. |
| `ready` | All blockers satisfied; may be claimed. |
| `in_progress` | Claimed by an agent; files may be changing. |
| `review` | Implementation done; acceptance verification pending. |
| `done` | Acceptance verified; state and handoff recorded. |
| `paused` | Deliberately stopped; reason recorded. |

### 2.2 Ticket board

| ID | Ticket | Layer | Status | Depends on | Owner / branch | Last note |
| --- | --- | --- | --- | --- | --- | --- |
| T00 | Scaffold and structure guardrails | Platform | **done** | — | main / 3cb7f2b | T00 complete |
| T01 | GitHub Pages pipeline configuration | Platform | **done** | T00 | main / f8c19ae | Config + local base path pass |
| T01B | Enable Pages and verify live deployment | Platform | **done** | T01 + Pages source | main / 195b714 | Live URL 200, sitemap 200, 404 works |
| T02 | Identity, navigation, skills, contributions, path contracts | Data | **done** | T00 | main / 9c940a7 | T02 complete |
| T03 | Design tokens, fonts, app shell | Frontend | **in_progress** | T01, T02, references | subagent / ticket/T03-shell | Font + shell work |
| T04 | Content pipeline, project content, media, helpers | Data | **done** | T00, T02 | main / e81e37c | T04 complete |
| T05 | Project detail page | Frontend | blocked | T03, T04 | — | T04 done; waiting T03 |
| T06 | Projects browsing | Frontend | blocked | T05, T04 | — | — |
| T07 | Log routes and empty state | Frontend | blocked | T06, T05, T04 | — | — |
| T08 | Homepage hero and Currently | Frontend | blocked | T06, T07, T02 | — | — |
| T09 | Skills, About, Contact | Frontend | blocked | T06, T02, About approval | — | About copy approval required |
| T10 | Open source section | Frontend | blocked | T09, T02 | — | — |
| T11 | 404 page | Frontend | blocked | T03 | — | — |
| T12 | RSS, sitemap, robots | Data | blocked | T04, T05, T07 | — | — |
| T13 | GoatCounter analytics | Platform | blocked | T01, T03 | — | Site code supplied |
| T14A | Independent QA and test suite | QA | blocked | T00-T13, T01B | — | Fresh QA agents |
| T14 | Release QA and launch | Platform | blocked | All tickets + T14A | — | Content freeze required |

---

## 3. Active claim

```text
Ticket: T03 — Design tokens, fonts, app shell
Agent/session: frontend subagent
Branch: ticket/T03-shell
```

The primary agent is the integrator.

---

## 4. External and content blockers

| ID | Blocker | Blocks | Owner | Status |
| --- | --- | --- | --- | --- |
| B01 | GitHub repository `debangshuc/portfolio` must be created | T01, T14 | Debangshu | Resolved: repo exists; T00 pushed |
| B02 | About copy final approval (135-word revised draft in `CONTENT_SPEC.md` §17.1) | T09, T14 | Debangshu | Pending |
| B03 | Self-hosted font files and licences downloaded/subset | T03 | Implementing agent | Open |
| B04 | Source project media fetched from `particle-simulation` repo and converted | T04 | Implementing agent | Resolved: WebP still 61 KB; diagram 134 KB |
| B05 | GoatCounter dashboard link domain changed from GitHub profile to portfolio URL | T14 | Debangshu | Deferred until site exists |
| B06 | Workflow environment variables `SITE_URL`, `BASE_PATH` configured | T01 | Implementing agent | Resolved: workflow fallbacks; variables optional |
| B07 | Node.js 22 LTS available locally/CI | T00 | Implementing agent | Resolved: Node 22.23.4 |
| B08 | GitHub Pages source must be set to GitHub Actions | T01B, T14 | Debangshu | Resolved: Pages source is GitHub Actions |

No ticket may mark these blockers resolved without evidence (link, screenshot, command output, or approval message).

---

## 5. Non-negotiable project decisions

- Static Astro site; **no runtime backend**, API, database, or auth.
- GitHub Pages deployment under `/portfolio/`; custom domain later.
- Dark theme only. Charcoal, ivory, muted grey, sage. No gradients, glows, large radii, or boxed cards.
- Reference images A-F are **inspiration only**; no literal copying.
- Project status is `prototype`; no “shipped” claim.
- Five merged DumboDB PRs are real and approved.
- Collision detection/graphics are **not** skills; they belong only in the case study.
- The log launches empty; routes, schema, RSS, sitemap, and empty state remain.
- Résumé is omitted from v1; no broken or “coming soon” link.
- Analytics: GoatCounter site code `debangshu`, production only, cookieless.
- No fabricated content, placeholder projects, fake terminal, or skill bars.

---

## 6. Layer ownership rules

| Layer | Tickets | Owns | Must not touch |
| --- | --- | --- | --- |
| Data / backend-equivalent | T02, T04, T12 | `src/data/`, `src/content/`, `src/lib/`, `src/types.ts`, `src/content.config.ts`, content assets, feed/sitemap/robots endpoints | `.astro` UI, page layouts, CSS |
| Frontend | T03, T05-T11 | `src/components/`, `src/layouts/`, `src/pages/`, `src/styles/`, figure placement in approved MDX | schemas, content helpers, data values, feed endpoints |
| Platform | T00, T01, T01B, T13, T14 | config, CI, analytics integration, release checks | product content, new features |
| QA | T14A | `tests/`, Playwright config, test scripts and test dependencies | product code, content, data, schemas, visual changes |

If a ticket needs work in another layer, do not mix it. Add a new ticket to §2.2 with explicit dependencies and stop.

**Exception:** T05 may add `<Figure>` imports/placement to the approved project MDX. It may not change frontmatter, copy, status, or metadata.

---

## 7. Agent claim protocol

1. Read this file and the ticket plan.
2. Confirm every blocker is `done` or explicitly cleared.
3. Check `Active claim`; never work on the same files as another active agent.
4. Set the ticket to `in_progress`, fill `Active claim`, and record the branch.
5. Create a branch named `ticket/Txx-short-slug`.
6. Implement only the ticket scope.
7. Run acceptance and verification checks.
8. Set the ticket to `review` if another agent must verify; otherwise `done`.
9. Record files, commands, commit, acceptance results, and handoff.
10. Mark dependent tickets `ready` only when all their blockers are satisfied.

If you cannot complete the ticket, set it to `blocked` and write the exact missing action. Do not leave it `in_progress` without a note.

---

## 8. Completion protocol

Copy this block into §11 (session log) when closing a ticket:

```text
Txx — <title>
Status: done
Agent/session: <id>
Branch: ticket/Txx-slug
Commit: <sha>
Files changed: <list>
Verification:
  typecheck: PASS/FAIL
  check: PASS/FAIL
  build: PASS/FAIL
  manual: <what was checked>
Acceptance: <n>/<n>
Deviations: <none or exact>
Next: <ticket now ready / blocked on ...>
```

If blocked:

```text
Txx — <title>
Status: blocked
Reason: <specific>
Tried: <commands/steps>
Needed: <exact decision/action>
Files changed so far: <list or none>
Do not start: <dependent tickets>
```

---

## 9. Verification commands

After T00:

```powershell
npm ci
npm run typecheck
npm run check
npm run build
npm run preview
```

Deployed checks:

- `https://debangshuc.github.io/portfolio/`
- A direct project URL: `/portfolio/projects/particle-simulation/`
- `/portfolio/log/`
- `/portfolio/404.html`
- `/portfolio/rss.xml`
- `/portfolio/sitemap-index.xml`
- `/portfolio/robots.txt`

Frontend tickets additionally require:

- 320, 375, 768, 1024, 1440 px screenshots or manual checks
- keyboard tab pass
- JavaScript-disabled pass
- reduced-motion pass
- no horizontal page scroll

---

## 10. Verification log

| Date | Ticket | Checks | Result | By |
| --- | --- | --- | --- | --- |
| 08 Dec 2026 | Spec set | Document review, link/fence checks | PASS | Planning agent |
| 08 Dec 2026 | T00 | `npm ci`, `npm run typecheck`, `npm run check`, `npm run build` | PASS | Primary agent |
| 08 Dec 2026 | T01 | `npm ci`, typecheck/check/build with `BASE_PATH=/portfolio`, local preview at `/portfolio/` | PASS (config/local) | T01 subagent |
| 08 Dec 2026 | T02 | `npm run typecheck`, `npm run check`, full build on merged main | PASS | Primary agent |
| 08 Dec 2026 | T01B | Live `/portfolio/` 200, sitemap 200, missing path 404, workflow green | PASS | Primary agent |
| 08 Dec 2026 | T04 | `npm ci`, typecheck, check, build on merged main; schema negative tests passed; 1 project/0 posts; media sizes checked | PASS | T04 subagent + primary |

Add one row per ticket completion. Do not overwrite previous rows.

---

## 11. Session log

| Date | Agent/session | Action | Result | Next |
| --- | --- | --- | --- | --- |
| 08 Dec 2026 | Planning agent | Created specs, reference synthesis, content intake, execution plan, this ledger | Ready for implementation | Start T00 |
| 08 Dec 2026 | Primary agent | Claimed T00; scaffolded Astro 7, strict TS, aliases, folder boundaries, scripts; verified build | T00 done | T02 in progress; T01 blocked on GitHub setup |
| 08 Dec 2026 | T01 subagent | Added Pages workflow, deployment README, local `/portfolio/` base-path verification | T01 config done; T01B blocked on Pages enablement | T03/T04 |
| 08 Dec 2026 | Primary agent | Added typed site/about/navigation/contributions data and path helpers; merged T01/T02; corrected commit identity to `debangshuc` / `chakrabortydebangshu2@gmail.com`; force-pushed main | T02 done; main corrected | T03/T04 in parallel |
| 08 Dec 2026 | Primary agent | Enabled Pages, fixed CI typecheck to run `astro sync`, deployed live | T01B done; live URL 200 | Integrate T03/T04 |
| 08 Dec 2026 | T04 subagent | Added schemas, approved MDX, media assets, content helpers, dates/reading time; negative schema tests | T04 done; merged e81e37c | Integrate T03; then T05 |

Append new entries; keep the history.

---

## 12. Open questions and pending copy

| Item | Status | Blocks |
| --- | --- | --- |
| About final wording | Revised 135-word draft; awaiting final approval | T09 |
| GoatCounter dashboard link domain | GitHub profile for now; change to portfolio URL at launch | T14 only |
| Custom domain | Deferred | Post-launch |
| Additional projects/posts | Deferred | Post-launch |
| Résumé PDF | Deferred | Post-launch |
| Favicon/OG image | To be produced in frontend/release tickets | T14 |

---

## 13. Protected files

- `docs/spec/**` — read-only during implementation unless the ticket explicitly updates a spec.
- `references/**` — read-only; do not copy or modify.
- `state.md` — every agent may update status, claims, and logs; do not rewrite history.
- `docs/IMPLEMENTATION_PLAN.md` — update only to correct ticket scope or add a new ticket; record the reason in §11.

---

## 14. Next action

**Integrate T03, then start T05.**

T03 is the only remaining foundation blocker. T04 content/media is approved and merged. The empty log produces a benign glob-loader warning; do not add a placeholder post.
