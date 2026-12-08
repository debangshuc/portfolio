# UI/UX Specification

**Product:** Debangshu Chakraborty portfolio
**Document version:** 1.0
**Status:** Draft for approval
**Date:** 08 December 2026
**Related documents:** [PRD.md](./PRD.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md), [COMPONENT_SPEC.md](./COMPONENT_SPEC.md), [CONTENT_SPEC.md](./CONTENT_SPEC.md), [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)

---

## 1. Purpose and experience principles

This document defines page structure, section hierarchy, responsive behaviour, and interaction details. It translates the visual system into concrete screens.

The experience should feel like reading a focused technical publication, with the character of a personal engineering notebook and the finish of a professional portfolio. Visual inspiration is synthesised from references A-F in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) §13; no reference layout or styling is copied.

- The first screen answers **who, what, and current status**.
- The second screen offers **evidence**, not a sales pitch.
- Every page has one clear next step.
- Nothing important is hidden behind hover, animation, or JavaScript.

### 1.1 Hierarchy rules

1. The name and technical direction dominate the homepage.
2. Projects and writing are the primary evidence. Skills and About support them.
3. Metadata is quiet but precise: mono, small, secondary.
4. Contact is always one or two interactions away.
5. Status is always explicit. In-progress work is labelled as such.

---

## 2. Navigation map and global shell

### 2.1 Route map

| Path | Page | Nav label |
| --- | --- | --- |
| `/` | Home | Wordmark |
| `/#skills` | Skills section | Skills |
| `/#about` | About section | About |
| `/#contact` | Contact section | Contact |
| `/projects/` | Projects index | Projects |
| `/projects/[slug]/` | Project detail | — |
| `/log/` | Log index | Log |
| `/log/[slug]/` | Log post | — |
| `/404.html` | Not found | — |

Desktop navigation has five items: **Projects**, **Log**, **Skills**, **About**, **Contact**.

- Projects and Log point to their index pages on every page. The homepage Projects and Log sections are previews; the full lists live at `/projects/` and `/log/`.
- Skills, About, and Contact point to `/#skills`, `/#about`, and `/#contact`. From the homepage they can use the same hash URLs; the browser scrolls in place.
- `aria-current="page"` is applied to Projects or Log on their index routes. On detail routes, the section link keeps the active visual state and uses `aria-current="true"` to indicate the current section without claiming the detail page is the index. Skills, About, and Contact are anchors and do not receive a dynamic active state in v1.
- Project detail and log post pages are reached from indexes and homepage lists, not from the global nav.

### 2.2 Global shell

```
┌──────────────────────────────────────────────────────────────┐
│ Skip to content (visible on focus)                           │
├──────────────────────────────────────────────────────────────┤
│ Debangshu Chakraborty          Projects Log Skills About ... │ 64px, sticky, 1px border
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  MAIN CONTENT                                                │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Footer: identity · navigation · links · meta                 │
└──────────────────────────────────────────────────────────────┘
```

#### Header

- 64 px tall, sticky, opaque `--color-bg`, 1 px bottom border.
- Wordmark: full name, Space Grotesk 15 px / 500, links to `/`. A 4 px accent square precedes the name and is `aria-hidden`.
- Desktop nav: visible at ≥768 px. Inter 14 px / 500, 24 px gap, 44 px minimum target height.
- Active route: accent text with a 2 px accent bottom border.
- Mobile (<768 px): wordmark plus a `Menu` summary with a chevron. The open panel is a full-width surface with stacked 44 px links, 1 px border, and no animation.
- The header remains 64 px at all widths. It does not hide on scroll.

#### Skip link

- First focusable element on every page.
- Visually hidden until focused, then displayed at the top-left with a surface background, border, and focus ring.
- Target: `<main id="main" tabindex="-1">`.

#### Main

- One `<main>` per page.
- `id="main"` and `tabindex="-1"` so the skip link moves focus correctly.
- Page content sections use `<section aria-labelledby="...">` with a visible heading, except the hero which uses the page's `h1`.

#### Footer

Three columns on desktop, stacked on mobile:

1. **Identity:** name, one-line positioning statement, optional "Open to internships".
2. **Navigate:** Projects, Log, Skills, About, Contact, RSS.
3. **Connect:** Email, GitHub, LinkedIn, optional Résumé when a PDF exists, optional Source repository.

Bottom row: `© 2026 Debangshu Chakraborty`, `Built with Astro`, optional `No cookies · Aggregate analytics`, and `Back to top`.

- Footer border-top is `--color-border-strong`.
- No newsletter, no social icon-only row, no large CTA block.
- The footer is not sticky.

### 2.3 Anchor offset

Sticky header height is 64 px. All in-page anchor targets use `scroll-margin-top: 80px` so headings are not obscured. Anchor jumps are instant; smooth scrolling is not used.

---

## 3. Homepage

### 3.1 Section order

| # | Section | Numbered? | Renders when |
| --- | --- | --- | --- |
| 0 | Hero | No | Always |
| 0.5 | Currently | No | At least 2 items exist |
| 1 | Projects | Yes | At least 1 visible project |
| 2 | Log | Yes | At least 1 published post |
| 3 | Skills | Yes | At least 2 skill groups |
| 4 | Open source | Yes | At least 1 contribution |
| 5 | About | Yes | Always |
| 6 | Contact | Yes | Always |

Numbering is computed at build time from the sections that actually render. If Open source is hidden, About becomes `04` and Contact `05`. There are no gaps.

### 3.2 Hero

**Purpose:** Establish identity, study stage, technical direction, and availability in one screen.

**Content slots:**

| Slot | Content | Constraint |
| --- | --- | --- |
| Eyebrow | `Computer Science Engineering undergraduate` | Mono 12 px uppercase, secondary, preceded by a 16 px accent rule |
| Name | `Debangshu` / `Chakraborty` | Space Grotesk 500, two lines on ≥768 px, `h1` |
| Focus statement | One or two sentences about systems, low-level computing, algorithms, and learning by building | ≤180 characters, 46ch measure, primary or lead colour |
| Objective | One sentence about seeking software engineering internships and building a long-term foundation | ≤140 characters, secondary |
| Actions | `View projects →`, `Read the log →` | Text/arrow links, no filled buttons. Résumé is omitted in v1. |
| Meta | Focus / Studying / Status | Mono labels, 3 rows |

**Layout:**

- Desktop ≥1024 px: 12-column grid. Text occupies columns 1-7; meta occupies columns 9-12. The empty column 8 is intentional.
- Tablet 768-1023 px: text full width; meta becomes a two-column list below the actions.
- Mobile <768 px: text, actions, then meta stacked.
- The hero is content-height, not `100vh`. Expect roughly 60-75% of a laptop viewport.
- The engineering grid sits behind the hero only, fading before the Currently strip.
- No portrait, no logo wall, no scroll indicator.

**Meta panel:**

| Label | Value example (placeholder until confirmed) | Link |
| --- | --- | --- |
| `FOCUS` | Systems, low-level computing, algorithms | None |
| `STUDYING` | B.Tech CSE, Techno India University, 2028 | None |
| `STATUS` | Open to software engineering internships | Contact |

Values are separated by 1 px rules. Labels are mono 12 px uppercase secondary; values are Inter 15 px primary. The status row includes a 6 px accent dot before the value.

**Draft copy direction, requiring approval:**

- Focus: "I study computer science and spend my time close to the machine: C, algorithms, operating systems, and the parts of the stack most people skip."
- Objective: "Looking for software engineering internships across backend, web, and systems, with a foundation in core computer science."

The final copy must be approved by the owner and must not claim experience beyond coursework and personal projects.

### 3.3 Currently

**Purpose:** Show honest, current activity without a dated changelog.

**Layout:**

- Full container width, top and bottom 1 px rules.
- Desktop: three columns, each with a mono label and a 15-16 px value. Optional arrow link on the value.
- Mobile: three stacked rows separated by 1 px rules.
- Padding-block: 24-32 px.
- No dates, no "last updated" timestamp, no progress bars.

**Content:**

| Label | Value | Rules |
| --- | --- | --- |
| `BUILDING` | Project name plus a short description or status | ≤90 characters; link to the project if public |
| `LEARNING` | One concrete topic, course, or system concept | ≤90 characters; no vague "learning new things" |
| `READING` | One book, paper, or course | ≤90 characters; omit if not applicable |

The module renders with 2 or 3 items. If only 2 exist, the grid uses two equal columns and the third slot is absent; no empty placeholder is shown. If fewer than 2 exist, the module is hidden.

### 3.4 Projects

**Purpose:** Lead with evidence while keeping the homepage scannable.

**Header:**

- Mono index `01`.
- Heading depends on status:
  - If at least one project has status `shipped`: **Selected projects**.
  - If no project is shipped but at least one exists: **Current work**.
- Intro: one sentence, ≤140 characters, secondary.

**Adaptive rules:**

| Project state | Homepage behaviour |
| --- | --- |
| 0 visible projects | Section is hidden entirely. No empty box, no fake placeholder. `/projects/` still exists with an honest empty state. |
| 1 visible project | One full-width editorial row. No lonely card in a three-column grid. |
| 2-3 visible projects | Two or three rows, each separated by a hairline. |
| >3 visible projects | Show the first three by `featured` then `order`, plus `All projects →`. |

**Ordering:** `featured: true` first, then ascending `order`, then most recently updated.

**Entry anatomy:**

```
01   Project name →
     One-sentence summary, maximum two lines.
     C · Python · Linux                    [status dot] In progress
```

- Index: mono 12 px secondary.
- Title: Space Grotesk 20-24 px, link to `/projects/[slug]/`.
- Summary: 14-16 px secondary, max two lines on home.
- Stack: max three items plus `+N`, mono 13 px.
- Status: always visible, label plus dot.
- Arrow: 16 px, secondary at rest; accent and 2 px translation on hover/focus. It sits immediately after the title inside the title link and is not a separate link.
- Full row is not clickable. Only the title link is interactive. This avoids nested links and ambiguous targets.
- No thumbnails, no screenshots, no cover images on the homepage. Evidence lives on the project page.

**Overflow action:** `All projects →` is a normal arrow link below the list, aligned left on mobile and right on desktop, shown only when more than three projects exist.

### 3.5 Log

**Purpose:** Show recent technical thinking and writing.

**Header:**

- Mono index.
- Heading: **Engineering log**.
- Intro: one sentence, ≤140 characters.
- Action: `RSS ↗` (desktop, right-aligned; mobile, below intro).

**List:**

- Latest three published, non-draft posts, newest first.
- Each row: date (mono 13 px), title (Space Grotesk 20 px link), tags (mono 12 px).
- No description on the homepage. The index page adds descriptions.
- No thumbnails, no excerpts longer than one line, no "featured post" treatment.
- After the list, show `All posts →` when more than three posts exist. When three or fewer exist, the nav Log item is sufficient and the link is omitted.

**Empty state:** If no posts exist, the section is hidden. `/log/` shows an honest empty state.

### 3.6 Skills

**Purpose:** Show a defensible toolkit without implying proficiency levels.

**Header:**

- Mono index.
- Heading: **Technical skills**.
- Intro: "What I use, and where I have used it." or a close variant.
- No action.

**Layout:**

- Definition list.
- Desktop: group label in columns 1-3, items in columns 4-12.
- Mobile: group label above items.
- Group labels: `Languages`, `Systems & tooling`, `Web`, `Foundations`. Use only groups that contain real entries.
- Each item is 15-16 px primary text. Evidence links follow inline as 13-14 px secondary underlined links.
- A final row, `Currently learning`, lists topics without evidence links.
- No logos, no progress bars, no percentages, no "advanced/intermediate" labels.

**Example structure (placeholders, not claims):**

```
LANGUAGES        C   Python   JavaScript
SYSTEMS          Linux   Git   GDB   [[TODO: confirm tools]]
WEB              HTML   CSS   [[TODO]]
FOUNDATIONS      Data structures   Algorithms   Computer architecture
CURRENTLY        [[TODO: operating systems, memory management]]
```

Evidence links are optional. If an item has no evidence yet, it appears without a link. A skill with neither evidence nor current use should not be listed.

### 3.7 Open source

**Purpose:** Provide a place for real external contributions without drawing attention to an empty section.

**Render rule:** Only render when `contributions.length > 0`. The section is absent from the DOM, the numbering, and the page when empty.

**Header:**

- Mono index.
- Heading: **Open source**.
- Intro: one sentence clarifying the scope: pull requests, issues, or documentation changes outside personal projects.

**Entry:**

- Project/repository name in mono 13 px.
- Contribution type in mono 12 px uppercase: `PR`, `ISSUE`, `DOCS`.
- Title as a link to the contribution.
- Date in mono 13 px.
- Status label: `Merged`, `Open`, `Closed` — text, not colour alone.

Rows are rule-separated. No contribution graph, no star counts, no automatically fetched statistics.

### 3.8 About

**Purpose:** Give context on study, interests, working style, and direction without a life story.

**Layout:**

- Heading **About**.
- Desktop: prose columns 1-7, facts columns 9-12.
- Mobile: prose then facts.
- Two or three short paragraphs, 120-200 words total.
- Facts list: `Education`, `Focus`, `Currently learning`, optional `Based in`.
- No portrait in v1.
- No pull quote, no signature, no "my journey".

**Paragraph prompts:**

1. What and where you study, and what you are currently working through.
2. What you are interested in and what you are building or learning.
3. How you approach problems and what kind of internship you are looking for.

No invented university, year, location, or achievement. Unconfirmed values remain `[[TODO: ...]]` until supplied.

### 3.9 Contact

**Purpose:** Make the primary conversion trivial.

**Layout:**

- Heading **Contact**.
- One paragraph, 40-80 words.
- Email link at 24-32 px, Space Grotesk, underlined, `mailto:`.
- Secondary links in a row or stack: GitHub and LinkedIn. A résumé link is optional and omitted in v1.
- No form, no input, no CAPTCHA, no "book a call".
- The email address is selectable text, not an image, and is not assembled by JavaScript.

**Draft copy direction:**

> I'm looking for software engineering internships where I can work on backend, web, or systems problems. My main interest is systems and low-level software, but I'm open to any SDE role where I can learn and contribute. Email is the best way to reach me.

Final copy requires approval.

---

## 4. Projects index (`/projects/`)

**Purpose:** A complete, honest list of current and past work.

**Structure:**

1. Header and nav.
2. Page header:
   - Mono kicker `PROJECTS`.
   - `h1` **Projects**.
   - Intro: one or two sentences, ≤200 characters. Example direction: "Work I have built or am building, with the decisions behind it. Status is kept current."
3. Full project list, same rows as the homepage, without a limit.
4. Optional empty state.
5. Footer.

**Rules:**

- Projects are not grouped by status. Manual `order` controls sequence; status is visible on each row.
- No filter controls, no tags, no search in v1.
- No "sort by" control.
- Entry summaries may extend to three lines on this page.
- The list is separated by hairlines. The first row has a top border; the last has a bottom border.
- Empty state: mono `IN PROGRESS`, one sentence ("No public case studies yet; the first one is being written."), and a link to the Log. No fake project.

**Page header spacing:** 96-128 px top padding below the header, 64-80 px before the list.

---

## 5. Project detail (`/projects/[slug]/`)

**Purpose:** Explain engineering judgement in 250-400 words, with evidence.

### 5.1 Structure

```
Header
└─ Breadcrumb: Projects / Project name
   h1 Project name
   Lead summary (1-2 sentences)
   Meta: Status · Stack · Repository · Updated
   ─────────────────────────────────────────────
   MDX body
   ├─ The problem
   ├─ Approach and decisions
   ├─ Implementation notes
   ├─ What I learned (optional)
   └─ Next (optional)
   ─────────────────────────────────────────────
   Previous / All projects / Next
Footer
```

### 5.2 Page header

| Element | Specification |
| --- | --- |
| Breadcrumb | `Projects / Name`, mono 12 px, secondary; `Projects` is a link, current item is not |
| Title | Space Grotesk 500, `clamp(2rem, 4vw, 3rem)` |
| Summary | Lead size, max 52ch, secondary or primary |
| Status | Status dot plus label, always visible |
| Stack | Mono 13 px, full list, separated by ` · ` |
| Repository | External link with `arrow-up-right`; if private, plain text "Repository private"; if absent, "Not public" |
| Updated | `Updated 08 Dec 2026` in mono 13 px; omit if no update date |
| Started | Optional `Started Oct 2026`; omit if not supplied |

The meta block is a 2×2 grid on mobile and a 4-column row on desktop, separated by 1 px rules. No boxed card.

### 5.3 Body

- MDX rendered inside a 68ch prose column.
- Required `h2` sections in order:
  1. **The problem** — 60-90 words.
  2. **Approach and decisions** — 90-140 words, including at least one rejected alternative or constraint.
  3. **Implementation notes** — 60-100 words, with one concrete detail.
- Optional:
  4. **What I learned** — 40-70 words.
  5. **Next** — 40-70 words, including current status or next step.
- Total body: 250-400 words. The counts exclude captions and code.
- No `h1` in the body. The page title is the only `h1`.
- Code excerpts: maximum 20 lines, only where they explain a decision. No full files, no install instructions, no decorative prompts.
- Figures: 1-2 per project. An architecture SVG after "Approach" and/or a real screenshot in "Implementation notes". Captions use `Fig. 01 — ...`.
- No table of contents at this length.
- No "Technologies" badge wall at the end; stack is already in the header.

### 5.4 Footer navigation

- `← All projects` on the left.
- Previous and next project titles on the right, if they exist; otherwise only the back link.
- A repeated repository link is allowed if the body references the code.
- No related-posts block.

### 5.5 Repository states

| State | Display |
| --- | --- |
| Public URL | External link labelled with the repository name or `Repository ↗` |
| Private repository, owner willing to discuss | `Repository private — walkthrough available on request` with a mailto link |
| No repository | `Not public` in secondary text; no link |
| Archived repository | Link plus status `Archived`; no implication of maintenance |

---

## 6. Log index (`/log/`)

**Purpose:** A chronological record of technical notes and write-ups.

The log may launch empty. This is a valid state: `/log/` shows the empty state, the homepage Log section is hidden, and the RSS link is hidden until the first post. No placeholder posts are allowed.

**Structure:**

1. Page header:
   - Mono kicker `LOG`.
   - `h1` **Engineering log**.
   - Intro, ≤200 characters, explaining the scope: notes from building, debugging, reading, and coursework.
   - `RSS ↗` link only when at least one post exists.
2. Flat list, newest first.
3. Footer.

**Entry:**

- Date: mono 13 px, `08 Dec 2026`, tabular.
- Title: Space Grotesk 20 px link.
- Description: 14-15 px secondary, max two lines.
- Tags: mono 12 px, `#c`, `#memory`, `#algorithms`; not links.
- Rule-separated rows, 24-32 px padding.

**Rules:**

- No pagination in v1. If the list exceeds 12 posts, add year dividers, not pagination.
- No tag filter UI.
- No search.
- Empty state: mono `NO ENTRIES`, one sentence, and an email link inviting the reader to check back. The homepage Log section is hidden when the index is empty.

---

## 7. Log post (`/log/[slug]/`)

**Structure:**

```
Header
└─ Back link: ← Log
   h1 Post title
   Date · Reading time · Tags
   ─────────────────────────────
   Prose (68ch)
   Code blocks, figures, footnotes
   ─────────────────────────────
   Optional correction note
   Previous / All posts / Next
Footer
```

**Rules:**

- `h1` is the post title. No duplicate title above it.
- Meta row: `<time datetime="...">08 Dec 2026</time>`, `6 min read`, tags. Mono 13 px secondary.
- Reading time is computed at 200 words per minute, rounded up, minimum 1 minute.
- Prose width 68ch. Headings inside the post use `h2` and `h3`.
- Code blocks follow the design system: horizontally scrollable, build-time highlighted, no copy button.
- Images have captions and alt text. No hero image by default.
- Optional end note: "If something here is wrong, email me." with a mailto link. This is honest and invites correction; it is not a comments section.
- Prev/next navigation shows post titles, not just "Previous" and "Next".
- No author card, no share buttons, no related posts, no comments.

---

## 8. 404 page

- Uses the global shell.
- Mono kicker `404 / NOT FOUND`.
- `h1` **This page doesn't exist.**
- One sentence: "The link may be out of date, or the page may have moved."
- Three arrow links: `Home`, `Projects`, `Log`.
- No search box, no terminal joke, no ASCII art, no automatic redirect.
- Returns HTTP 404 on GitHub Pages via `404.html`.

---

## 9. Responsive behaviour

### 9.1 Breakpoint matrix

| Width | Layout | Navigation | Typography | Notable changes |
| --- | --- | --- | --- | --- |
| 320-479 px | Single column, 20 px gutters | `Menu` disclosure | Hero 44-48 px, body 16 px | Dates above titles; meta stacked; code scrolls; email wraps |
| 480-767 px | Single column, 24 px gutters | `Menu` disclosure | Hero 48-56 px | Project meta can use two columns |
| 768-1023 px | Two-column where useful, 32-40 px gutters | Inline nav | Hero 56-64 px | Hero meta two columns; section header index + title |
| 1024-1279 px | 12-column editorial grid, 48 px gutters | Inline nav | Hero 64-72 px | Full asymmetric hero; three-column entries |
| 1280-1599 px | Container capped at 1120 px | Inline nav | Same | Extra space becomes outer margin |
| 1600+ px | Container capped, background extends | Inline nav | Same | No layout changes |

### 9.2 Mobile-first rules

- Base CSS is single-column. Enhancements are added with `min-width` media queries.
- Do not hide essential content on mobile. The homepage order is identical; only arrangement changes.
- Navigation collapses into a disclosure, not a bottom tab bar or a full-screen overlay with animation.
- The hero name may wrap naturally below 768 px. Do not force a two-line break at narrow widths if it creates overflow.
- Project rows stack: index, title, summary, stack, status, arrow. The status may sit above the title on mobile if it improves scanning, but the DOM order must remain title → summary → status.
- Dates in log rows move above titles on mobile; the DOM order remains date → title for screen readers.
- Long technical strings, URLs, and email addresses use `overflow-wrap: anywhere` and never cause page-level horizontal scroll.
- Code blocks and tables scroll inside their own containers, not the page.
- Touch targets are at least 44 px tall for nav, menu, project titles, log titles, and contact links.

### 9.3 Zoom and reflow

- At 200% browser zoom on a 1280 px viewport, content reflows to a single column without loss.
- At 320 CSS px width and 400% zoom, content remains operable, with only code blocks and data tables scrolling horizontally.
- Sticky header must not consume more than 10% of the viewport height at 320 px. At 64 px, it is within budget.

---

## 10. Interaction details

### 10.1 Navigation

- Header is sticky; no hide-on-scroll.
- Active page indicator: accent text plus 2 px bottom border.
- Hover: text primary; focus: accent outline; active: as above.
- Mobile menu:
  - Native `<details>` / `<summary>`.
  - Summary label: `Menu`, with a chevron that rotates 180° via CSS when open (optional; if reduced motion, instant).
  - Panel: full-width, surface background, 1 px bottom border, stacked links with 44 px rows.
  - Escape closes the menu when JavaScript is available. Clicking a link closes it when JavaScript is available; without JavaScript, the page navigates and the menu state is irrelevant on the new page. Same-page anchor clicks may leave the panel open without JavaScript; this is acceptable because the user can close it with the summary.
  - Focus remains on the summary when opened. No focus trap; it is a disclosure, not a modal.
- `Back to top` in the footer links to `#main` or `#top`. Use `#top` on the body for predictable behaviour. No smooth scroll.

### 10.2 Links

- Internal arrows point right; external arrows point up-right.
- External links open in a new tab only when leaving the site, with `rel="noopener noreferrer"` and an accessible note: "opens in a new tab".
- Do not open mailto links in a new tab.
- When a résumé exists, it opens in a new tab or downloads, with the file size noted: `Résumé (PDF, 120 KB) ↗`. The size must be real. Résumé is omitted in v1.
- No link opens a modal or lightbox.

### 10.3 Project and log rows

- The title is the only link in a row.
- Hover on the row (not the title) does not reveal content. It may subtly change the title underline and arrow; no background shift by default.
- Focus on the title produces the standard focus ring and accent arrow.
- Pressed state reduces the arrow translation; no layout shift.
- Status badges are not interactive and have no tooltip.

### 10.4 Code blocks

- Horizontal scroll with visible scrollbar styling if supported.
- `tabindex="0"` and `role="region"` with `aria-label="Code sample"` when the block overflows.
- Keyboard users can scroll with arrow keys when focused.
- No line numbers by default. Add them only if a post refers to specific lines; then they are part of the code text, not interactive.
- No copy button in v1.

### 10.5 Images and diagrams

- No lightbox, no zoom-on-hover, no parallax.
- Images are static, with 1 px border and caption.
- If an image fails to load, its alt text and caption remain visible; the layout does not collapse.
- SVG diagrams are not interactive.

### 10.6 Analytics

- Analytics loads asynchronously in production only.
- No visible UI change. No consent banner.
- If the script fails, the page is unaffected.

### 10.7 Motion

- Colour, border, and underline transitions only; 120-160 ms.
- Arrow translates 2 px on hover/focus.
- Reduced motion removes transitions and transforms.
- No page transitions, no scroll-triggered reveals, no animated grid.

---

## 11. States

### 11.1 Empty states

| Condition | Where | Behaviour |
| --- | --- | --- |
| No projects | Homepage | Projects section hidden entirely; numbering closes the gap |
| No projects | `/projects/` | Empty state with mono `IN PROGRESS`, one sentence, link to Log |
| No log posts | Homepage | Log section hidden |
| No log posts | `/log/` | Empty state with mono `NO ENTRIES`, one sentence, email link |
| No contributions | Homepage | Open source section hidden entirely |
| No skills groups | Homepage | Skills section hidden; this should not happen at launch |
| No "Currently" items | Homepage | Module hidden |
| Missing project cover | Project page | No media block; text-only page remains complete |
| Missing repository | Project page | "Not public" text, no button |
| Draft content | All | Excluded from routes, indexes, RSS, and sitemap at build time |

### 11.2 Loading states

- The site is static. There are no spinners, skeletons, or content placeholders.
- Fonts use `font-display: swap`. Text is readable during load.
- Images below the fold use lazy loading and reserve space with width/height attributes to avoid layout shift.
- Above-the-fold content has no image dependency.

### 11.3 Error states

- Content schema errors fail the build with a clear message. The site never deploys with invalid frontmatter.
- A remaining `[[TODO]]` marker fails the pre-launch content check.
- A missing page shows the custom 404.
- No client-side error boundary is needed because there is no client framework.
- The site has no service worker and no offline mode in v1.

---

## 12. Accessibility behaviour

### 12.1 Structure

- One `h1` per page. Headings descend in order.
- Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main>`, `<footer>`.
- Mobile and desktop navigation are separate `<nav>` elements with distinct labels; the hidden one uses `display: none` so it is absent from the accessibility tree.
- Sections are labelled by their headings via `aria-labelledby`.
- The skip link is the first focusable element.
- The current route uses `aria-current="page"` on exact index routes and `aria-current="true"` on section links when a detail page is open.

### 12.2 Keyboard

- All interactive elements are reachable in DOM order.
- Focus is always visible.
- The mobile menu is operable with Enter/Space on the summary; Escape closes it when JavaScript is available.
- Code blocks that overflow are focusable and labelled.
- No keyboard traps.
- Tab order follows visual order at every breakpoint.

### 12.3 Screen readers

- Decorative grid and icons are `aria-hidden`.
- Status is announced as text, not colour.
- Stack separators are CSS or `aria-hidden` text, so screen readers do not read "middot middot".
- Dates use `<time datetime="...">`.
- Tags are announced as a list, not as a run-on string.
- External links announce that they open in a new tab.
- Reading time is plain text: "6 min read".
- The mobile menu summary has an accessible name of "Menu".

### 12.4 Visual

- Contrast follows [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) §3.2.
- 200% zoom and 320 px reflow pass.
- Text is not embedded in images except screenshots, which have alt text and captions.
- No information is conveyed by colour alone.
- Focus rings remain visible in forced-colours mode; do not remove outlines.
- `prefers-reduced-motion` is respected.

### 12.5 Content

- Alt text describes the purpose of the image, not its pixels.
- Captions add context and do not repeat alt text.
- Link text is meaningful out of context; avoid "here" and "read more".
- Page titles are unique.
- `lang="en-GB"` on the root element.

---

## 13. UI acceptance criteria

| ID | Criterion | Verification |
| --- | --- | --- |
| UX-AC-01 | Homepage renders Hero, Currently, Projects, Log, Skills, Open source (conditional), About, Contact in that order. | Visual inspection and DOM order |
| UX-AC-02 | Section numbers are sequential and gap-free when optional sections are hidden. | Build with contributions empty and populated |
| UX-AC-03 | Projects module follows the adaptive rules in §3.4 and never shows placeholder projects. | Test with 0, 1, 2, 3, and 4 project files |
| UX-AC-04 | Project detail pages contain the required body sections and 250-400 words of body copy. | Content check and manual count |
| UX-AC-05 | Log index is flat, newest first, with no pagination or tag filters. | Visual inspection |
| UX-AC-06 | All routes and anchors work from the homepage and from subpages, including under `/portfolio/`. | Link test |
| UX-AC-07 | Mobile layout has no page-level horizontal scroll at 320 px and 375 px. | Browser test |
| UX-AC-08 | Header is 64 px, sticky, opaque, and does not obscure anchor targets. | Visual and scroll test |
| UX-AC-09 | Every interactive element has visible hover and focus states; hover is never required for information. | Keyboard and pointer test |
| UX-AC-10 | The site is fully usable with JavaScript disabled. | No-JS pass |
| UX-AC-11 | Empty states exist for projects and log indexes and contain no fake content. | Test with empty collections |
| UX-AC-12 | 404 page provides Home, Projects, and Log recovery links. | Direct URL test |
| UX-AC-13 | Reading order matches DOM order at every breakpoint; no CSS reordering of meaningful content. | Screen reader and DOM inspection |
| UX-AC-14 | All images have alt text or are marked decorative; captions are present where specified. | Content audit |
| UX-AC-15 | No résumé link renders while no PDF exists. | Build inspection with empty resume value |
| UX-AC-16 | With an empty log, the homepage Log section is hidden, `/log/` shows the empty state, and the RSS link is hidden. | Build with empty log collection |
