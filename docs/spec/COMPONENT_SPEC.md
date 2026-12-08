# Component Specification

**Product:** Debangshu Chakraborty portfolio
**Document version:** 1.0
**Status:** Draft for approval
**Date:** 08 December 2026
**Related documents:** [PRD.md](./PRD.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), [UI_UX_SPEC.md](./UI_UX_SPEC.md), [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md), [CONTENT_SPEC.md](./CONTENT_SPEC.md), [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)

---

## 1. Purpose and conventions

This document inventories every UI component, defines its responsibility, props, states, accessibility contract, and composition rules.

### 1.1 Conventions

- Components are `.astro` files in `src/components/`.
- Props are typed with TypeScript interfaces. No `any`.
- Components are server-rendered only. None hydrate on the client.
- Presentational components receive view models. Only the global shell (`Header`, `Footer`) reads site data directly.
- Pages query and sort content collections, then pass typed view models down. Components do not call `getCollection`.
- Components that create internal URLs use the `withBase()` helper. `ArrowLink` treats its `href` as final.
- Styles are scoped to the component. Shared tokens live in `src/styles/tokens.css`.
- No component may introduce a new colour, spacing, or radius value outside the design system.
- Class names are semantic and local: `.project-entry`, `.project-entry__title`, `.project-entry__meta`.
- Variants use `data-*` attributes or a `variant` prop, not ad-hoc boolean props.
- Every component must render correctly with JavaScript disabled.
- Every interactive element must have a visible focus state.
- Components must not render placeholder or fabricated content. Empty states are explicit.
- Visual direction follows the reference synthesis in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) §13. No component copies a reference site's layout, styling, or assets.

### 1.2 View models

The TypeScript interfaces and HTML sketches in this document are specification contracts, not implementation files. Their purpose is to fix component boundaries, required data, and semantics before code is written.

```ts
type ProjectStatus =
  | 'in-progress'
  | 'prototype'
  | 'paused'
  | 'shipped'
  | 'archived';

interface ProjectSummary {
  slug: string;
  title: string;
  summary: string;
  status: ProjectStatus;
  stack: string[];
  featured: boolean;
  updated?: Date;
}

interface PostSummary {
  slug: string;
  title: string;
  description: string;
  publishedAt: Date;
  tags: string[];
  readingTime: number;
}

interface ContributionItem {
  project: string;
  type: 'PR' | 'ISSUE' | 'DOCS';
  title: string;
  url: string;
  date: string;
  status: 'Merged' | 'Open' | 'Closed';
}

interface NavItem {
  label: string;
  href: string;
  match?: 'exact' | 'prefix';
  external?: boolean;
}
```

---

## 2. Component inventory

| ID | Component | Category | Used on | Responsibility |
| --- | --- | --- | --- | --- |
| C01 | `BaseLayout` | Shell | All pages | Document shell, skip link, header, main, footer, analytics |
| C02 | `BaseHead` | Shell | All pages | SEO, social metadata, canonical, fonts, JSON-LD |
| C03 | `SkipLink` | Shell | All pages | Keyboard bypass to main content |
| C04 | `Header` | Shell | All pages | Sticky header, wordmark, desktop/mobile navigation |
| C05 | `NavLinks` | Navigation | Header, MobileMenu, Footer | Renders a list of navigation links with active state |
| C06 | `MobileMenu` | Navigation | Header | Native disclosure menu below 768 px |
| C07 | `Footer` | Shell | All pages | Identity, navigation, contact links, meta |
| C08 | `Icon` | Utility | Many | Inline SVG icon by name |
| C09 | `Section` | Layout | Homepage | Section wrapper with heading and optional index |
| C10 | `SectionHeader` | Layout | Section | Index, heading, intro, optional action |
| C11 | `PageHeader` | Layout | Index pages | Kicker, `h1`, intro, optional action |
| C12 | `Hero` | Homepage | Home | Identity, focus, objective, actions, meta |
| C13 | `HeroGrid` | Decoration | Hero | Static engineering grid |
| C14 | `MetaList` | Homepage | Hero | Label/value facts |
| C15 | `Currently` | Homepage | Home | Building / Learning / Reading |
| C16 | `ProjectList` | Content | Home, Projects index | Project rows, limit, empty state |
| C17 | `ProjectEntry` | Content | ProjectList | One editorial project row |
| C18 | `StatusBadge` | Content | ProjectEntry, Project detail | Dot plus status label |
| C19 | `TechList` | Content | ProjectEntry, Project detail | Inline monospace stack |
| C20 | `LogList` | Content | Home, Log index | Chronological post rows |
| C21 | `LogEntry` | Content | LogList | One log row |
| C22 | `DateText` | Utility | Log, project meta | Semantic, formatted date |
| C23 | `TagList` | Content | LogEntry, Log post | Non-interactive tag labels |
| C24 | `Skills` | Homepage | Home | Grouped skills definition list |
| C25 | `Contributions` | Homepage | Home | Conditional contribution list |
| C26 | `ContributionEntry` | Content | Contributions | One contribution row |
| C27 | `About` | Homepage | Home | Prose and facts |
| C28 | `FactsList` | Content | About | Label/value facts |
| C29 | `Contact` | Homepage | Home | Email and secondary links |
| C30 | `ArrowLink` | Navigation | Many | Internal/external text link with arrow |
| C31 | `EmptyState` | Feedback | Index pages | Honest empty state with one next step |
| C32 | `Breadcrumb` | Navigation | Detail pages | Path back to index |
| C33 | `Prose` | Content | Project/log detail | Typographic wrapper for rendered Markdown |
| C34 | `Figure` | Content | MDX bodies | Optimised image, alt text, caption |
| C35 | `PostNav` | Navigation | Detail pages | Previous / all / next |
| C36 | `HeroActions` | Homepage | Hero | Grouped action links (optional composition) |

Components C36 is optional; the same result can be composed inline in `Hero`. It is included to keep action spacing consistent.

---

## 3. Shell components

### C01 — `BaseLayout.astro`

**Responsibility:** The document shell for every page.

**Props**

```ts
interface BaseLayoutProps {
  title: string;
  description: string;
  canonicalPath: string;        // base-relative, e.g. '/projects/foo/'
  image?: string;               // absolute or base-relative OG image
  noindex?: boolean;
  article?: {
    published: Date;
    updated?: Date;
    tags: string[];
  };
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}
```

**Renders**

- `<html lang="en-GB">`
- `<head>` via `BaseHead`
- `<body>`
  - `SkipLink`
  - `Header` with the current path
  - `<main id="main" tabindex="-1">` with slot
  - `Footer`
  - Optional analytics script

**Rules**

- Exactly one `main` and one `h1` per page (the page supplies the `h1`).
- The layout does not wrap content in a container; pages and sections manage their own containers.
- `canonicalPath` must be passed through `withBase()` and made absolute by `BaseHead`.
- The layout never renders page-specific headings.

**Accessibility**

- Skip link is the first focusable element.
- `main` is focusable via `tabindex="-1"`.
- Language is set.
- No landmark duplication.

---

### C02 — `BaseHead.astro`

**Responsibility:** Metadata, fonts, icons, canonical URL, social cards, structured data.

**Props**

```ts
interface BaseHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  image?: string;
  noindex?: boolean;
  article?: {
    published: Date;
    updated?: Date;
    tags: string[];
  };
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}
```

**Renders**

- `charset`, `viewport`
- `<title>` using the pattern in [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md) §9.1
- `meta name="description"`
- `link rel="canonical"` (absolute)
- Open Graph and Twitter tags
- `meta name="theme-color" content="#111315"`
- `meta name="color-scheme" content="dark"`
- `meta name="referrer" content="strict-origin-when-cross-origin"`
- Favicon and Apple touch icon
- Font preloads for Space Grotesk and Inter
- RSS alternate link
- Optional JSON-LD script

**Rules**

- Titles and descriptions are never empty.
- Canonical URLs include the base path and trailing slash.
- OG image URLs are absolute.
- No duplicate meta tags.
- No keywords meta tag.
- JSON-LD is serialised safely; content is owner-controlled, but escape `<` to avoid injection.

---

### C03 — `SkipLink.astro`

**Responsibility:** Keyboard bypass link.

**Props:** None.

**Renders:** `<a href="#main" class="skip-link">Skip to content</a>`.

**Rules**

- Visually hidden until `:focus-visible`.
- When visible: top-left, surface background, 1 px border, focus ring, 12 px padding, 44 px min height.
- Must appear above the sticky header (`z-index` above header).

---

### C04 — `Header.astro`

**Responsibility:** Sticky global header.

**Props**

```ts
interface HeaderProps {
  currentPath: string;   // pathname with base included
}
```

**Renders**

- `<header class="site-header">`
  - Wordmark link to `/`
  - `NavLinks` for desktop
  - `MobileMenu` for mobile
- Decorative accent square before the wordmark.

**Data**

- Reads `site.name` from `src/data/site.ts`.
- Navigation items are defined once in `src/data/navigation.ts` or exported from `site.ts`.

**Rules**

- Height 64 px at all widths.
- Sticky with `top: 0`, opaque background, 1 px bottom border.
- No blur, no shrink, no hide-on-scroll.
- Desktop nav hidden below 768 px; mobile menu hidden at 768 px and above.
- The résumé is not in the header. When a PDF exists, it lives in the contact section and footer; it is omitted in v1.
- Active state is computed by `NavLinks`, not by the header.

**Accessibility**

- `<header>` landmark.
- Wordmark link has accessible text, not just the accent square.
- Mobile menu summary is labelled "Menu".
- The hidden navigation variant uses `display: none`, so it is absent from the accessibility tree.

---

### C05 — `NavLinks.astro`

**Responsibility:** Render a navigation list with active-state logic.

**Props**

```ts
interface NavLinksProps {
  items: NavItem[];
  currentPath: string;
  variant: 'desktop' | 'mobile' | 'footer';
  ariaLabel: string;
}
```

**Active logic**

- Strip the base path from `currentPath`.
- `match: 'exact'`: active when paths are equal (ignoring trailing slash).
- `match: 'prefix'`: active when the path starts with the item path.
- Default: exact.
- Prefix matching respects path segment boundaries (`/projects/` does not match `/projects-archive`).
- Projects and Log use prefix matching so detail pages keep the section active.
- Anchor links never receive `aria-current`.

**Renders**

- `<nav aria-label={ariaLabel}>`
- `<ul>` / `<li>` / `<a>`
- `aria-current="page"` on an exact active page link; `aria-current="true"` on a section link when a detail route is open.

**Variants**

| Variant | Layout | Type |
| --- | --- | --- |
| desktop | Horizontal, 24 px gap | Inter 14 px / 500 |
| mobile | Vertical, 44 px rows | Inter 15 px |
| footer | Vertical or wrapped, 8 px gap | Inter 14 px |

**Rules**

- 44 px minimum target height.
- Hover: text primary; focus: accent outline; active: accent text plus 2 px bottom border (desktop only).
- No underline at rest.
- No icons in navigation.
- Footer variant does not show active borders.

---

### C06 — `MobileMenu.astro`

**Responsibility:** Mobile navigation disclosure.

**Props**

```ts
interface MobileMenuProps {
  items: NavItem[];
  currentPath: string;
}
```

**Renders**

```html
<details class="mobile-menu">
  <summary>Menu <Icon name="chevron-down" /></summary>
  <div class="mobile-menu__panel">
    <NavLinks variant="mobile" ariaLabel="Mobile" />
  </div>
</details>
```

**Rules**

- Native `<details>` / `<summary>`; no custom button or ARIA menu role.
- Visible only below 768 px.
- Summary is 44 px tall, with a chevron that rotates when open (instant under reduced motion).
- Panel is full-width, surface background, 1 px border, stacked links.
- No focus trap. It is a disclosure, not a modal.
- Without JavaScript: fully operable; the panel may remain open after a same-page anchor click.
- With JavaScript: closes on link click and `Escape`, returning focus to the summary.

**Accessibility**

- Summary has an accessible name "Menu".
- Chevron is `aria-hidden`.
- Panel links follow in DOM order after the summary.
- No `aria-expanded` is added manually; `<details>` supplies native state.

---

### C07 — `Footer.astro`

**Responsibility:** Global footer.

**Props:** None (reads site data).

**Renders**

- Three columns:
  - Identity: name, one-line positioning, availability.
  - Navigate: Projects, Log, Skills, About, Contact, RSS.
  - Connect: Email, GitHub, LinkedIn, optional Résumé when a PDF exists, optional Source.
- Bottom row: copyright year (computed at build), `Built with Astro`, optional analytics note, `Back to top`.

**Rules**

- 1 px `border-strong` top border.
- No newsletter, no large CTA, no social icon-only row.
- Email uses `mailto:`.
- RSS uses `/rss.xml`.
- Résumé link is omitted entirely when no PDF exists; when present, it includes file size if known.
- Analytics note appears only when analytics is enabled.
- `Back to top` links to `#top`; the body has `id="top"`.
- Footer nav does not show active state.

**Accessibility**

- `<footer>` landmark.
- Link labels are explicit: `Email Debangshu`, `GitHub profile`, `LinkedIn profile`, and `Résumé PDF` only when a résumé exists.
- External links announce the new tab.
- Copyright text is readable, not a link.

---

## 4. Layout components

### C09 — `Section.astro`

**Responsibility:** A homepage section with consistent spacing, border, heading, and numbering.

**Props**

```ts
interface SectionProps {
  id: string;                 // anchor id, e.g. 'projects'
  index?: string;             // '01', '02'; absent for Hero/Currently
  title?: string;             // heading text
  intro?: string;             // one sentence
  action?: {
    label: string;
    href: string;
    external?: boolean;
  };
  bordered?: boolean;         // default true
  // Default slot: section content
}
```

**Renders**

```html
<section id={id} aria-labelledby={`${id}-title`} class="section">
  <div class="container">
    <SectionHeader ... />
    <slot />
  </div>
</section>
```

**Rules**

- Vertical padding `clamp(4rem, 9vw, 7.5rem)`.
- Top hairline by default, except the first section after the hero if the Currently strip already provides a border.
- `scroll-margin-top: 80px`.
- The section owns the container; children do not add another container.
- Heading level is `h2`.
- If `title` is absent, no `SectionHeader` renders; the section must still be labelled by an existing heading. Avoid this case.

---

### C10 — `SectionHeader.astro`

**Responsibility:** Editorial section header.

**Props**

```ts
interface SectionHeaderProps {
  id: string;                 // used for the heading id
  index?: string;
  title: string;
  intro?: string;
  action?: {
    label: string;
    href: string;
    external?: boolean;
  };
}
```

**Layout**

- Desktop: index columns 1-2, title columns 3-8, intro columns 9-12.
- Action: right-aligned in the intro column or below it; never floating over the title.
- Mobile: index above title; title; intro; action as a normal arrow link.

**Rules**

- Index: mono 12 px, secondary, tabular, two digits.
- Title: Space Grotesk, `--text-h2`.
- Intro: 17-18 px, secondary, max 52ch.
- Action: `ArrowLink` with mono or Inter 500, 13-14 px.
- No decorative accent rule.
- Heading id is exactly `${id}-title` for `aria-labelledby`.

---

### C11 — `PageHeader.astro`

**Responsibility:** Header for index pages and other non-homepage pages.

**Props**

```ts
interface PageHeaderProps {
  kicker?: string;            // mono eyebrow, e.g. 'PROJECTS'
  title: string;              // h1
  intro?: string;
  action?: {
    label: string;
    href: string;
    external?: boolean;
  };
}
```

**Rules**

- `h1` uses `--text-h1`.
- Kicker is mono 12 px uppercase secondary.
- Intro max 60ch, secondary or primary at lead size.
- Top padding 96-128 px; bottom padding 64-80 px.
- No grid texture on subpages.
- Action aligns right on desktop, below intro on mobile.

---

## 5. Homepage components

### C12 — `Hero.astro`

**Responsibility:** First screen identity and direction.

**Props**

```ts
interface HeroProps {
  eyebrow: string;
  name: string;               // 'Debangshu Chakraborty'
  nameLines: [string, string]; // ['Debangshu', 'Chakraborty']
  focus: string;              // 1-2 sentences
  objective: string;          // 1 sentence
  actions: Array<{
    label: string;
    href: string;
    external?: boolean;
    variant?: 'primary' | 'secondary';
  }>;
  meta: Array<{
    label: string;
    value: string;
    href?: string;
  }>;
}
```

**Renders**

- `HeroGrid` decorative layer.
- Eyebrow: 16 px accent rule, mono uppercase text.
- `h1` with two spans, one per name line.
- Focus paragraph, max 46ch.
- Objective paragraph, secondary.
- Actions: `ArrowLink` group.
- `MetaList`.

**Rules**

- No image, portrait, badge, or logo.
- No full-viewport height.
- Name break is forced on ≥768 px; natural wrap below.
- `h1` is the only `h1` on the homepage.
- Primary action is `View projects`; secondary action is `Read the log`. A résumé action is optional and omitted in v1.
- Actions wrap on mobile without overflow.
- Meta values are factual; unknown values are not rendered.

**Accessibility**

- Decorative grid hidden.
- Actions are links, not buttons.
- The accent rule is decorative.
- Reading order: eyebrow, name, focus, objective, actions, meta.

---

### C13 — `HeroGrid.astro`

**Responsibility:** Static engineering grid behind the hero.

**Props:** None.

**Rules**

- `aria-hidden="true"`, `pointer-events: none`.
- Absolute inset 0, behind content.
- 64 × 64 px cells, 1 px lines, 3.5% opacity.
- Masked at the bottom and sides.
- No animation, no assets.
- Must not reduce text contrast.

---

### C14 — `MetaList.astro`

**Responsibility:** Label/value facts in the hero and elsewhere.

**Props**

```ts
interface MetaListProps {
  items: Array<{
    label: string;
    value: string;
    href?: string;
  }>;
  variant?: 'hero' | 'inline';
}
```

**Renders:** `<dl>` with `<div>` wrappers, `<dt>` label, `<dd>` value.

**Rules**

- Hero variant: rows separated by 1 px rules; label mono 12 px uppercase secondary; value Inter 15 px primary.
- Inline variant: used in detail headers; 2×2 grid on mobile, 4 columns on desktop.
- Optional link underline.
- Status row may include a 6 px accent dot; the dot is decorative and the text carries the meaning.
- No box background.

---

### C15 — `Currently.astro`

**Responsibility:** Building / Learning / Reading strip.

**Props**

```ts
interface CurrentlyProps {
  items: Array<{
    label: 'Building' | 'Learning' | 'Reading';
    value: string;
    href?: string;
  }>;
}
```

**Rules**

- 2-3 items; if fewer than 2, the parent does not render the component.
- Desktop: equal columns, top and bottom hairline.
- Mobile: stacked rows with hairline separators.
- Label mono 12 px uppercase secondary; value Inter 15-16 px primary.
- Optional arrow link on the value; no external tab for internal links.
- No dates, timestamps, progress bars, or "last updated".
- Values must be ≤90 characters; longer values wrap to a second line, but content must be edited to fit.

---

## 6. Content components

### C16 — `ProjectList.astro`

**Responsibility:** Render project rows with limit, ordering, and optional empty state.

**Props**

```ts
interface ProjectListProps {
  projects: ProjectSummary[];
  limit?: number;
  variant: 'home' | 'index';
  showAllLink?: {
    label: string;
    href: string;
  };
}
```

**Rules**

- Preserves the order passed by the page. The page applies `featured`/`order` sorting.
- `limit` truncates for the homepage. Never renders a "show more" button.
- First row has a top border; last row has a bottom border.
- `variant="home"` clamps summaries to two lines; `index` allows three.
- Empty list: renders nothing. The page decides whether to hide the section or show `EmptyState`.
- `showAllLink` renders an arrow link below the list, left-aligned on mobile and right-aligned on desktop. Omit it when the list is not truncated.
- No headings inside the list; the section supplies the heading.
- No cards, grid, shadows, or thumbnails.

---

### C17 — `ProjectEntry.astro`

**Responsibility:** One project row.

**Props**

```ts
interface ProjectEntryProps {
  project: ProjectSummary;
  index: number;              // 1-based; rendered as two digits
  variant: 'home' | 'index';
}
```

**Renders**

```html
<article class="project-entry">
  <span class="project-entry__index" aria-hidden="true">01</span>
  <div class="project-entry__main">
    <h3 class="project-entry__title">
      <a href={withBase(`/projects/${slug}/`)}>
        {title}
        <Icon name="arrow-right" />
      </a>
    </h3>
    <p>{summary}</p>
  </div>
  <div class="project-entry__meta">
    <StatusBadge status={status} />
    <TechList items={stack} max={3} />
  </div>
</article>
```

**Rules**

- The title is the only link. The arrow sits inside the title link and is `aria-hidden`; it is not a second link.
- The arrow is a visual affordance, not a separate control. Clicking anywhere on the title text or arrow follows the same link.
- Status is visible at all widths.
- Meta column aligns top.
- Mobile stacks index, title, summary, meta.
- Hover/focus: title underline and arrow movement; no background shift by default.
- `article` is appropriate because each entry is self-contained.
- Heading level is `h3` under the section `h2`.

**States**

| State | Visual |
| --- | --- |
| Default | Text primary title, secondary summary, border hairline |
| Hover (pointer) | Title underline, arrow accent and +2 px |
| Focus-visible | 2 px accent outline on the title link, arrow accent |
| Active | Arrow returns to +1 px; no colour change |
| Visited | Same as default |
| In progress | Status dot accent, label "In progress" |
| Paused | Hollow dot, label "Paused" |

---

### C18 — `StatusBadge.astro`

**Responsibility:** Visible development status.

**Props**

```ts
interface StatusBadgeProps {
  status: ProjectStatus;
}
```

**Mapping**

| Status | Label | Dot |
| --- | --- | --- |
| `in-progress` | In progress | Filled accent |
| `prototype` | Prototype | Filled accent |
| `paused` | Paused | Hollow `border-strong` |
| `shipped` | Shipped | Filled ivory |
| `archived` | Archived | Hollow `border` |

**Rules**

- Renders a `<span>` with dot and text, not a pill.
- Dot is 6 px, `aria-hidden`.
- Label is mono 12 px uppercase secondary.
- Text carries the meaning; colour is supplementary.
- No tooltip, no animation, no pulsing.
- `data-status` attribute for styling.

---

### C19 — `TechList.astro`

**Responsibility:** Inline stack/technology list.

**Props**

```ts
interface TechListProps {
  items: string[];
  max?: number;
  variant?: 'inline' | 'detail';
  ariaLabel?: string;
}
```

**Rules**

- Renders `<ul>` with inline `<li>` items or a single text run with separators.
- Separator ` · ` is decorative and `aria-hidden` or implemented with CSS `::after`.
- Max three items on entries; remaining count shown as `+N` with an accessible label "and N more".
- Detail variant shows all items, wraps, mono 13 px.
- No logos, colours, or pills.

---

### C20 — `LogList.astro`

**Responsibility:** Render log rows.

**Props**

```ts
interface LogListProps {
  posts: PostSummary[];
  limit?: number;
  variant: 'home' | 'index';
  showRss?: boolean;
  showAllLink?: {
    label: string;
    href: string;
  };
}
```

**Rules**

- Preserves page-provided order (newest first).
- Home: no descriptions; index: descriptions.
- First/last hairline treatment.
- No pagination, filtering, or tag links.
- Empty list renders nothing; page decides on `EmptyState`.
- RSS is a section action, not a per-list control; `showRss` is optional and defaults false.
- `showAllLink` renders below the list when the homepage list is truncated; omit it when three or fewer posts exist.

---

### C21 — `LogEntry.astro`

**Responsibility:** One log row.

**Props**

```ts
interface LogEntryProps {
  post: PostSummary;
  variant: 'home' | 'index';
}
```

**Renders**

- `DateText`
- `h3` with link to `/log/<slug>/`
- Optional description
- `TagList`

**Rules**

- Date is above the title on mobile, left column on desktop.
- Title is the only link.
- Tags are not links.
- No reading time on the homepage; index may show it in the meta row.
- No thumbnail.
- Heading level `h3`.

---

### C22 — `DateText.astro`

**Responsibility:** Consistent semantic dates.

**Props**

```ts
interface DateTextProps {
  date: Date | string;
  variant?: 'default' | 'muted';
  prefix?: string;            // e.g. 'Updated'
}
```

**Rules**

- Renders `<time datetime="YYYY-MM-DD">08 Dec 2026</time>`.
- Formats in `en-GB`, UTC, with a two-digit day and abbreviated month.
- Tabular figures.
- Mono 13 px, secondary.
- Invalid dates fail the build upstream; the component does not guess.
- No relative dates ("2 days ago"), which age poorly.

---

### C23 — `TagList.astro`

**Responsibility:** Non-interactive tag labels.

**Props**

```ts
interface TagListProps {
  tags: string[];
  max?: number;
  ariaLabel?: string;         // default 'Tags'
}
```

**Rules**

- Renders `<ul aria-label="Tags">`.
- Each tag displayed as `#tag` in mono 12 px secondary.
- Not links. No hover state, no pointer cursor.
- Maximum three tags; extra tags are not shown in v1.
- Separators are CSS; screen readers hear list items.
- Empty array renders nothing.

---

### C24 — `Skills.astro`

**Responsibility:** Grouped, evidence-linked skills.

**Props**

```ts
interface SkillsProps {
  groups: Array<{
    group: string;
    items: Array<{
      name: string;
      evidence?: {
        label: string;
        href: string;
        external?: boolean;
      };
    }>;
  }>;
  currentlyLearning?: string[];
}
```

**Rules**

- Renders a `<dl>` with one `<div>` per group.
- Group label `<dt>` mono 12 px uppercase secondary.
- Items `<dd>` Inter 15-16 px primary, wrapping.
- Evidence is an inline underlined link, 13-14 px secondary.
- Evidence hrefs are final (already base-resolved) or external.
- `Currently learning` is a final group with no evidence links.
- No bars, percentages, levels, logos, or brand colours.
- If `groups.length < 2`, the parent hides the section.

---

### C25 — `Contributions.astro`

**Responsibility:** Conditional open-source list.

**Props**

```ts
interface ContributionsProps {
  items: ContributionItem[];
}
```

**Rules**

- If `items.length === 0`, renders nothing. The parent must not render the section either.
- Renders a rule-separated list, maximum five items on the homepage if the data ever grows.
- No contribution graph, star counts, or fetched statistics.
- Heading is supplied by `Section`.
- No "No contributions yet" state; the section is absent.

---

### C26 — `ContributionEntry.astro`

**Props**

```ts
interface ContributionEntryProps {
  item: ContributionItem;
}
```

**Renders**

- Project name (mono 13 px secondary)
- Type (`PR`, `ISSUE`, `DOCS`) mono 12 px uppercase
- Title link (external, `arrow-up-right`)
- Date
- Status label (`Merged`, `Open`, `Closed`) with a simple dot

**Rules**

- Status is text, not colour alone.
- External link announces the new tab.
- No logos or repository cards.
- Date uses `DateText`.

---

## 7. About and contact

### C27 — `About.astro`

**Responsibility:** Concise biography layout.

**Props**

```ts
interface AboutProps {
  paragraphs: string[];       // 2-3 paragraphs, pre-approved copy
  facts: Array<{
    label: string;
    value: string;
  }>;
}
```

**Rules**

- Renders prose in a 68ch column and facts in a right column on desktop.
- Paragraphs are plain text, not Markdown, to avoid arbitrary HTML in site data.
- 120-200 words total.
- No portrait, pull quote, signature, timeline, or skill bars.
- Facts list uses `FactsList`.
- Empty paragraphs are not rendered. Missing facts are omitted, not shown as TODO.

---

### C28 — `FactsList.astro`

**Props**

```ts
interface FactsListProps {
  items: Array<{
    label: string;
    value: string;
  }>;
  variant?: 'about' | 'meta';
}
```

**Rules**

- `<dl>` with 1 px separators.
- Label mono 12 px uppercase secondary; value Inter 15 px primary.
- Maximum four items in About.
- No icons.

---

### C29 — `Contact.astro`

**Responsibility:** Primary conversion block.

**Props**

```ts
interface ContactProps {
  heading?: string;           // default 'Contact'
  text: string;               // 40-80 words
  email: string;
  links: Array<{
    label: string;
    href: string;
    external?: boolean;
    icon?: 'github' | 'linkedin' | 'file-text' | 'rss';
    note?: string;            // e.g. 'PDF, 120 KB'
  }>;
}
```

**Renders**

- Heading (provided by `Section`; the component may omit its own heading).
- Paragraph.
- Large `mailto:` link.
- Secondary link list.

**Rules**

- Email is visible text, selectable, and a working `mailto:`.
- No JavaScript obfuscation, no image, no form.
- Email link 24-32 px Space Grotesk, underline `border-strong`; hover accent.
- Secondary links use `ArrowLink` or a simple list.
- Résumé link is optional; when present, it includes a size note.
- No "Let's build something amazing" copy.

---

## 8. Navigation and feedback

### C30 — `ArrowLink.astro`

**Responsibility:** Consistent text link with arrow.

**Props**

```ts
interface ArrowLinkProps {
  href: string;               // final URL, already base-resolved for internal links
  label: string;
  external?: boolean;
  variant?: 'inline' | 'nav' | 'cta' | 'mono';
  icon?: 'arrow-right' | 'arrow-up-right' | 'rss' | 'file-text';
  hideIcon?: boolean;
}
```

**Rules**

- Internal: `arrow-right`; external: `arrow-up-right` and `rel="noopener noreferrer"`, `target="_blank"`.
- External link includes visually hidden "(opens in a new tab)".
- Variants:
  - `inline`: Inter 15-16 px, normal weight, underline.
  - `nav`: Inter 14-15 px / 500, no underline at rest.
  - `cta`: Inter 15-16 px / 500, stronger emphasis, no filled background.
  - `mono`: mono 13 px for metadata actions such as RSS.
- Arrow is 16 px, decorative when text is present; `aria-hidden`.
- Hover/focus: accent, arrow +2 px.
- Reduced motion: no translation.
- Do not nest `ArrowLink` inside another link.
- No button appearance.

---

### C31 — `EmptyState.astro`

**Responsibility:** Honest empty state for index pages.

**Props**

```ts
interface EmptyStateProps {
  label: string;              // 'IN PROGRESS' | 'NO ENTRIES'
  title: string;
  body: string;
  action?: {
    label: string;
    href: string;
  };
}
```

**Rules**

- Left-aligned, no illustration, no emoji.
- Label mono 12 px secondary.
- Title Space Grotesk 20-24 px.
- Body max 52ch secondary.
- One arrow link maximum.
- No skeleton cards or fake entries.
- Renders inside the page container with section padding.

---

### C32 — `Breadcrumb.astro`

**Responsibility:** Detail-page path.

**Props**

```ts
interface BreadcrumbProps {
  items: Array<{
    label: string;
    href?: string;            // absent for current page
  }>;
}
```

**Rules**

- `<nav aria-label="Breadcrumb">` with an ordered list.
- Separator `/` via CSS or `aria-hidden`.
- Current item has `aria-current="page"` and no link.
- Mono 12 px secondary.
- No home icon.
- Truncate long titles visually? No; allow wrapping at narrow widths.

---

### C33 — `Prose.astro`

**Responsibility:** Typographic wrapper for rendered Markdown/MDX.

**Props**

```ts
interface ProseProps {
  class?: string;
}
```

**Rules**

- Applies styles to child `h2`, `h3`, `p`, `ul`, `ol`, `li`, `blockquote`, `pre`, `code`, `table`, `hr`, `a`, `strong`.
- Max width 68ch.
- `h2` top margin 48 px, bottom 16 px; `h3` top 32 px, bottom 12 px.
- Paragraph spacing 16-20 px.
- Lists use standard markers; `::marker` color accent is permitted sparingly.
- Blockquotes use a 2 px accent left border.
- Tables get a scroll wrapper; the wrapper needs an accessible label.
- No `h1` styling; content must not include `h1`.
- Images inside prose are handled by `Figure`, not raw `<img>`.
- Links use body link styling.
- Inline code styling per design system.
- No drop caps, no decorative first-letter, no justified text.

---

### C34 — `Figure.astro`

**Responsibility:** Optimised image or diagram with alt text and caption.

**Props**

```ts
interface FigureProps {
  src: ImageMetadata;
  alt: string;                // required; empty only if purely decorative
  caption?: string;
  width?: number;             // displayed max width
  sizes?: string;
  loading?: 'lazy' | 'eager';
  class?: string;
}
```

**Rules**

- Uses Astro `<Image>` with responsive widths for raster images.
- SVG is rendered as an image with explicit dimensions; inline SVG is allowed only if authored directly in the component.
- `alt` is required by the component and by content review.
- Caption renders `<figcaption>` with mono 12 px secondary, prefixed `Fig. 01 — ` by the author, not automatically.
- Image has 1 px border and 2 px radius.
- Below-fold images use `loading="lazy"` and `decoding="async"`.
- Explicit width/height or aspect ratio to avoid CLS.
- No lightbox, hover zoom, or caption overlay.
- Missing image or missing alt fails the build.

---

### C35 — `PostNav.astro`

**Responsibility:** Previous/next and back navigation.

**Props**

```ts
interface PostNavProps {
  previous?: { title: string; href: string };
  next?: { title: string; href: string };
  back: { label: string; href: string };
}
```

**Rules**

- Three-part layout: back link left, previous/next right.
- Previous/next show titles, not just arrows.
- External? No; internal only.
- On mobile, stack with 1 px separators.
- No "related posts".

---

## 9. Composition and data flow

### 9.1 Page composition

```
BaseLayout
├─ SkipLink
├─ Header
│  ├─ NavLinks (desktop)
│  └─ MobileMenu → NavLinks (mobile)
├─ main
│  ├─ index.astro
│  │  ├─ Hero → HeroGrid, HeroActions, MetaList
│  │  ├─ Currently
│  │  ├─ Section → ProjectList → ProjectEntry → StatusBadge, TechList
│  │  ├─ Section → LogList → LogEntry → DateText, TagList
│  │  ├─ Section → Skills
│  │  ├─ Section → Contributions (conditional) → ContributionEntry
│  │  ├─ Section → About → FactsList
│  │  └─ Section → Contact → ArrowLink
│  ├─ projects/index.astro
│  │  ├─ PageHeader
│  │  └─ ProjectList / EmptyState
│  ├─ projects/[slug].astro
│  │  ├─ Breadcrumb
│  │  ├─ PageHeader (project variant)
│  │  ├─ Prose → Figure
│  │  └─ PostNav
│  ├─ log/index.astro
│  │  ├─ PageHeader
│  │  └─ LogList / EmptyState
│  ├─ log/[slug].astro
│  │  ├─ Breadcrumb
│  │  ├─ PageHeader (post variant)
│  │  ├─ Prose → Figure
│  │  └─ PostNav
│  └─ 404.astro
└─ Footer
```

### 9.2 Data flow

```
content collections ──► lib/content.ts ──► page ──► view models ──► components
site.ts ─────────────► Header/Footer/Hero/Contact
contributions.ts ────► page ──► Contributions
```

Rules:

- Pages own data selection, filtering, sorting, section numbering, and conditional rendering.
- Components are pure renderers of their props.
- `Header` and `Footer` may read `site.ts` directly because they are global shell and always present.
- No component mutates props or global data.
- No component fetches at runtime.

### 9.3 Conditional rendering matrix

| Condition | Parent behaviour | Component behaviour |
| --- | --- | --- |
| No projects | Homepage omits Section; index renders EmptyState | ProjectList renders nothing for empty array |
| No posts | Homepage omits Section; index renders EmptyState | LogList renders nothing for empty array |
| No contributions | Homepage omits Section | Contributions renders nothing |
| Fewer than 2 Currently items | Homepage omits Currently | Currently requires 2-3 items |
| Fewer than 2 skill groups | Homepage omits Skills | Skills renders nothing |
| No cover image | Project page omits Figure | Figure requires a valid src |
| No repo | Project header omits link | StatusBadge unaffected |
| Draft entry | Filtered before props | Component never receives drafts |

---

## 10. State matrix

| Component | Default | Hover | Focus-visible | Active/pressed | Disabled |
| --- | --- | --- | --- | --- | --- |
| `ArrowLink` | Text primary, arrow secondary | Accent, +2 px | Accent outline, accent arrow | +1 px | Not used |
| `NavLinks` item | Secondary text | Primary text | Accent outline | — | No active state |
| Active nav item | Accent text, 2 px border | Accent | Accent outline | — | — |
| `ProjectEntry` title | Primary, no underline | Underline, arrow accent | Outline, arrow accent | Arrow +1 px | — |
| `LogEntry` title | Primary | Underline | Outline | — | — |
| `MobileMenu` summary | Closed, chevron down | Text primary | Accent outline | — | — |
| `MobileMenu` open | Surface panel, chevron up | — | Focus stays on summary | — | — |
| `StatusBadge` | Static | No hover | Not focusable | — | — |
| `TagList` | Static | No hover | Not focusable | — | — |
| `Figure` | Static | No hover | Not focusable | — | — |
| `EmptyState` action | Arrow link | Accent | Outline | — | — |

No component has a loading state. No component uses a disabled visual state in v1.

---

## 11. Accessibility contracts

| Component | Contract |
| --- | --- |
| `BaseLayout` | One `main`, skip link, `lang`, focusable main target |
| `BaseHead` | Unique title and description; canonical; no duplicate meta |
| `SkipLink` | Becomes visible on focus, precedes header |
| `Header` | `header` landmark; wordmark name; no icon-only links |
| `NavLinks` | `nav` with distinct label; `aria-current="page"` or `aria-current="true"`; 44 px targets |
| `MobileMenu` | Native `<details>`; summary "Menu"; Escape enhancement; no focus trap |
| `Footer` | `footer` landmark; explicit link labels; external-tab notice |
| `Section` | `section` labelled by its `h2`; anchor offset |
| `SectionHeader` | Correct `h2` id; index is not the only section label |
| `PageHeader` | Single `h1` |
| `Hero` | Single `h1`; decorative grid and rule hidden; reading order |
| `MetaList` | `<dl>` semantics; labels are not placeholder text |
| `Currently` | `<dl>` semantics; no time-dependent content |
| `ProjectList` | Ordered list of `article` entries; no nested links |
| `ProjectEntry` | `h3` under section `h2`; title is the only link; status text |
| `StatusBadge` | Text label; dot hidden; no colour-only meaning |
| `TechList` | List semantics; separators hidden; +N announced |
| `LogList` | Ordered list; newest first; no interactive tags |
| `LogEntry` | `h3`; semantic date; title only link |
| `DateText` | `<time datetime>`; no relative dates |
| `TagList` | List semantics; non-interactive |
| `Skills` | `<dl>` semantics; evidence links meaningful |
| `Contributions` | List semantics; status text; external-tab notice |
| `ContributionEntry` | Meaningful external link text; date; status text |
| `About` | Plain paragraphs; no fake headings |
| `FactsList` | `<dl>` semantics |
| `Contact` | `mailto:` link with visible address; no form |
| `ArrowLink` | Accessible name includes label; external notice |
| `EmptyState` | Honest message; one next step; no fake content |
| `Breadcrumb` | `nav aria-label="Breadcrumb"`; current item not a link |
| `Prose` | Heading order; scrollable code and tables labelled |
| `Figure` | Required alt; caption; no text baked into images |
| `PostNav` | Descriptive link text; no "click here" |

---

## 12. Testing matrix

| Check | Method | Applies to |
| --- | --- | --- |
| Type safety | `astro check` / `tsc` | All components |
| Build-time schema | `npm run build` with invalid fixture | Collections, pages |
| Keyboard order | Tab through each template | Shell, nav, entries, contact |
| Focus visibility | Keyboard pass, forced colours | All interactive components |
| Screen reader names | NVDA/VoiceOver spot check | Header, entries, footer, arrows |
| Contrast | axe + manual | All text and UI |
| Responsive | 320, 375, 768, 1024, 1440 px | All templates |
| No-JS | Browser with JS disabled | Shell, nav, content |
| Reduced motion | OS setting | Arrow links, menu chevron |
| Long content | 60-character title, 160-character summary, long stack | Entries, headers |
| Empty data | Empty collections | Lists, empty states |
| External links | Click test | Footer, contributions, arrows |
| Base path | Deploy under `/portfolio/` | All links and assets |

### 12.1 Edge cases

- A project title with a very long unbroken word.
- An email address that wraps at 320 px.
- Three tags plus a long title in a log row.
- A project with six stack items on a mobile entry.
- A missing `updated` date.
- A private repository note longer than 80 characters (schema rejects).
- A log post with a wide code block.
- A figure with a tall aspect ratio.
- A browser with webfonts blocked.
- A user with reduced motion enabled.
- A user tabbing backward through the mobile menu.

---

## 13. Component acceptance criteria

| ID | Criterion | Verification |
| --- | --- | --- |
| CP-AC-01 | Every component listed in §2 has a typed props interface and no `any`. | Code review and `astro check` |
| CP-AC-02 | No presentational component calls `getCollection` or fetches at runtime. | Code review |
| CP-AC-03 | All internal URLs are base-aware. | Deployed subpath test |
| CP-AC-04 | Project and log titles are the only links in their rows. | DOM inspection |
| CP-AC-05 | Status, tags, and stacks are not rendered as pills or badges with backgrounds. | Visual review |
| CP-AC-06 | Every interactive component has hover, focus-visible, and reduced-motion behaviour. | Keyboard and OS-setting test |
| CP-AC-07 | Empty collections render nothing in lists and honest empty states on index pages. | Fixture test |
| CP-AC-08 | No component renders fabricated placeholder content. | Content review |
| CP-AC-09 | Heading levels follow the page hierarchy. | DOM/heading outline check |
| CP-AC-10 | All images go through `Figure` with alt text and caption support. | MDX review |
| CP-AC-11 | The mobile menu works without JavaScript and closes with Escape when JavaScript is enabled. | No-JS and JS tests |
| CP-AC-12 | Components at 320 px do not cause page-level horizontal scroll. | Responsive test |
| CP-AC-13 | External links include `rel="noopener noreferrer"` and an accessible new-tab notice. | DOM inspection |
| CP-AC-14 | `Section` numbering is supplied by the page and renders without gaps. | Homepage with/without contributions |
| CP-AC-15 | Component styles reference tokens, not raw colour values. | Code review |
| CP-AC-16 | Footer and Contact omit the résumé link when no PDF exists. | Build with empty résumé value |
