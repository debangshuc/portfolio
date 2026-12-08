# Design System

**Product:** Debangshu Chakraborty portfolio
**Document version:** 1.0
**Status:** Draft for approval
**Date:** 08 December 2026
**Related documents:** [PRD.md](./PRD.md), [UI_UX_SPEC.md](./UI_UX_SPEC.md), [TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md), [COMPONENT_SPEC.md](./COMPONENT_SPEC.md), [CONTENT_SPEC.md](./CONTENT_SPEC.md), [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)

---

## 1. Purpose

This document is the single source of truth for the site's visual language. It defines the tokens, typography, spacing, borders, texture, interaction states, and component styling rules that every page and component must follow.

The system is intentionally narrow. A small set of well-tuned decisions, applied consistently, produces a stronger identity than a large component library. If a value is not defined here, it must not be invented in a component. Add it to this document first.

---

## 2. Visual concept

**Dark Technical Editorial.**

The site should read like a well-set technical publication: calm, precise, text-led, and comfortable to read for several minutes. It should not read like a SaaS landing page, a terminal emulator, or a hacker-themed personal site. The target feeling is **a personal engineering notebook combined with a polished professional portfolio**.

The design synthesises one principle from each supplied reference: a subtle technical grid and dark engineering aesthetic (A), Swiss modernist layout discipline and whitespace (B), typography-driven personal identity (C), structured technical information (D), a minimal project index (E), and restrained monospace typography (F). No reference site is reproduced. The full analysis, including rejected patterns, is in §13.

Five defining characteristics:

1. **Charcoal, not black.** The background is a warm-neutral dark grey. Pure black is prohibited.
2. **Ivory type on charcoal.** Body text is a warm off-white (ivory), never pure white. Secondary text is a muted grey.
3. **One restrained accent.** A desaturated sage green is used for focus, selection, active status, and small navigational signals. It is not a decorative fill colour.
4. **Rules and grid, not cards and shadows.** Structure comes from 1 px hairlines, alignment, and whitespace. Surfaces are flat. There are no floating cards, drop shadows, glows, or glass effects.
5. **Editorial hierarchy with technical metadata.** Large Space Grotesk headings, readable Inter body text, and IBM Plex Mono labels, dates, stacks, and statuses.

### 2.1 Emotional targets

| Target | How the design achieves it |
| --- | --- |
| Curiosity | Generous whitespace, specific metadata, and content that invites reading rather than selling |
| Technical depth | Monospace metadata, numbered sections, diagrams, and a quiet engineering grid |
| Discipline | Strict spacing scale, horizontal rules, consistent alignment, no ornamental motion |
| Honesty | Visible status labels, no inflated statistics, no fake terminal, plain language |
| Distinction | Asymmetric editorial layouts and rule-separated entries instead of a generic card grid |

### 2.2 Prohibited visual patterns

- Gradients, glows, neon, blur, glassmorphism, or coloured shadows.
- Pure black `#000000` or pure white `#FFFFFF` as surfaces or body text.
- Border radii above 2 px. No pills, no rounded cards.
- Box shadows of any kind. Elevation is expressed by borders and background shift only.
- Icon grids, feature-card trios, floating badges, star ratings, or testimonial cards.
- Terminal windows, blinking cursors, fake shell prompts, Matrix rain, or code-as-background.
- Animated grid lines, animated gradients, parallax, scroll-jacking, or page transitions.
- Stock photography, 3D avatars, or AI-generated project imagery.
- Skill bars, percentage rings, or proficiency meters.
- More than one accent hue. Status is conveyed by label and dot shape, not by red/amber/green traffic lights.

---

## 3. Colour

### 3.1 Core tokens

| Token | Value | Role |
| --- | --- | --- |
| `--color-bg` | `#111315` | Page background, hero, body |
| `--color-surface` | `#1B1F22` | Inset panels, code blocks, mobile menu sheet, table headers |
| `--color-surface-raised` | `#22272B` | Inline code, hovered row, secondary inset |
| `--color-code-bg` | `#16191C` | Code-block background and syntax-theme base |
| `--color-border` | `#2A2F33` | Default 1 px hairlines, section rules, image borders |
| `--color-border-strong` | `#3A4146` | Hover borders, active nav underline, underlines for body links |
| `--color-text` | `#E6E6E1` | Ivory primary text: headings, body copy, labels |
| `--color-text-secondary` | `#858B90` | Descriptions, metadata, captions, inactive navigation |
| `--color-text-disabled` | `#5E656A` | Disabled or purely decorative text only; never essential copy |
| `--color-accent` | `#9AB99F` | Focus ring, selection, active status dot, active navigation, small accents |
| `--color-accent-hover` | `#B7CFBB` | Accent text or icon on hover |
| `--color-accent-muted` | `rgba(154, 185, 159, 0.12)` | Very small tinted areas only; never a large fill |
| `--color-grid` | `rgba(230, 230, 225, 0.035)` | Hero engineering grid lines |
| `--color-selection-bg` | `#9AB99F` | Text selection background |
| `--color-selection-text` | `#111315` | Text selection foreground |
| `--color-focus` | `#9AB99F` | Focus outline |

No other colour tokens are permitted in v1. If a new semantic colour is proposed, it must be added to this table and contrast-tested first.

### 3.2 Contrast verification

Measured against WCAG 2.x relative luminance:

| Pair | Ratio | Requirement | Result |
| --- | --- | --- | --- |
| Primary text `#E6E6E1` on background `#111315` | 15.1:1 | 4.5:1 body | Pass |
| Primary text on surface `#1B1F22` | 13.4:1 | 4.5:1 body | Pass |
| Secondary text `#858B90` on background | 5.45:1 | 4.5:1 body | Pass |
| Secondary text on surface | 4.8:1 | 4.5:1 body | Pass |
| Accent `#9AB99F` on background | 8.8:1 | 4.5:1 body / 3:1 UI | Pass |
| Accent on surface | 7.8:1 | 4.5:1 body / 3:1 UI | Pass |
| Border `#2A2F33` on background | 1.4:1 | Decorative only | Not used for essential boundaries |
| Disabled text `#5E656A` on background | 3.2:1 | Non-essential only | Not used for essential copy |

Rules:

- Body text must meet 4.5:1. Large text (≥24 px regular or ≥18.66 px bold) may use 3:1, but this system does not rely on that exception.
- Secondary text is for descriptions, captions, and metadata that remain useful but not essential. Primary content must use `--color-text`.
- `--color-text-disabled` must never carry information required to understand or operate the site.
- Hairlines are decorative. Any boundary that is essential to identifying a control must use a 3:1 or stronger indicator, such as the focus ring or a text label.
- Never place body text directly over the hero grid without checking the composite contrast. The grid is set at 3.5% opacity and must remain below the text layer; if it measurably reduces contrast, lower the opacity.

### 3.3 Accent usage rules

The accent is a signal, not a surface. It may appear in:

- The 16 px rule or dot beside the hero eyebrow.
- Focus outlines.
- Text selection.
- Active navigation item and its underline.
- Filled status dots for active work.
- Hover and focus states for links, arrows, and nav items.
- The small `RSS` or external-link icon on hover.
- A 2 px left border on blockquotes or callouts, used sparingly.

It must not appear in:

- Large background areas, hero washes, or section fills.
- Headings or body paragraphs at rest.
- Borders around every project entry or card.
- Decorative shapes, gradients, or grid lines.
- More than two accent elements in a single viewport, except focus/selection states.

The accent must never be the only indicator of status or interactivity. Labels and underlines carry the meaning.

### 3.4 Colour usage examples

| Element | Default | Hover | Focus | Active/current |
| --- | --- | --- | --- | --- |
| Body link | Text primary, underline `border-strong` | Text accent, underline accent | Text accent, 2 px accent outline | Visited keeps the same colour |
| Navigation link | Text secondary | Text primary | Accent outline | Text accent, 2 px accent bottom border |
| Arrow link | Text primary, arrow secondary | Text accent, arrow accent, arrow moves 2 px | Accent outline, arrow accent | Pressed: no colour change, arrow returns 1 px |
| Status dot (active) | Accent fill | No hover | N/A | Label remains visible |
| Status dot (inactive) | Hollow `border-strong` | No hover | N/A | Label remains visible |
| Section rule | `border` | N/A | N/A | N/A |
| Code block | Surface, border | N/A | N/A | N/A |

### 3.5 Theme scope

Dark only.

- `<meta name="color-scheme" content="dark">`
- `<meta name="theme-color" content="#111315">`
- No `prefers-color-scheme` switching, no toggle, no persisted preference.
- Native form controls are not used. If a future control is added, style it explicitly for dark mode.

---

## 4. Typography

### 4.1 Families and roles

| Role | Family | Weights | Fallback stack | Usage |
| --- | --- | --- | --- | --- |
| Display | Space Grotesk | 500, 600 | `"Space Grotesk", "Inter", system-ui, sans-serif` | Name, page titles, section headings, project titles |
| Body | Inter | 400, 500 | `"Inter", system-ui, -apple-system, "Segoe UI", sans-serif` | Paragraphs, descriptions, navigation labels |
| Mono | IBM Plex Mono | 400, 500 | `"IBM Plex Mono", ui-monospace, "SFMono-Regular", Consolas, monospace` | Section indices, dates, stacks, statuses, tags, code, captions, small labels |

Rules:

- Headings use Space Grotesk 500 by default. 600 is reserved for the hero name and page titles if 500 feels too light at large sizes.
- Body uses Inter 400. Inter 500 is for emphasis, navigation, and short labels only. Do not bold whole paragraphs.
- Mono is used for metadata, not for body copy. The only exception is code.
- Do not use italics for emphasis. Use weight or sentence structure.
- Do not use more than three families. No icon fonts, no display serif, no handwriting fonts.
- Font files are self-hosted Latin-subset WOFF2, with the OFL licence files included in the repository.

### 4.2 Type scale

Sizes are specified in `rem` with a 16 px root. Fluid values use `clamp()` and must be verified at 320 px, 768 px, and 1440 px.

| Token | Size | Line height | Tracking | Usage |
| --- | --- | --- | --- | --- |
| `--text-hero` | `clamp(2.75rem, 7vw, 4.5rem)` (44-72 px) | 0.98 | -0.035em | Homepage name only |
| `--text-h1` | `clamp(2rem, 4vw, 3rem)` (32-48 px) | 1.08 | -0.03em | Page titles on subpages, 404 title |
| `--text-h2` | `clamp(1.5rem, 2.6vw, 2rem)` (24-32 px) | 1.15 | -0.02em | Section headings, case-study headings |
| `--text-h3` | `1.25rem` (20 px) | 1.3 | -0.01em | Project titles in lists, subheadings |
| `--text-lead` | `clamp(1.0625rem, 1.5vw, 1.25rem)` (17-20 px) | 1.6 | 0 | Hero description, page intro, case-study summary |
| `--text-body` | `clamp(1rem, 1.2vw, 1.0625rem)` (16-17 px) | 1.65 | 0 | Body copy, list items |
| `--text-small` | `0.875rem` (14 px) | 1.5 | 0 | Captions, secondary metadata, footer |
| `--text-label` | `0.75rem` (12 px) | 1.35 | 0.08em, uppercase | Section indices, eyebrow labels, status labels |
| `--text-meta` | `0.8125rem` (13 px) | 1.45 | 0.01em | Dates, stacks, tags, technical metadata |
| `--text-code` | `0.8125rem` (13 px) mobile / `0.875rem` (14 px) desktop | 1.6 | 0 | Code blocks and inline code |

Rules:

- Use no more than four type sizes in a single section. The hierarchy is carried by scale, weight, colour, and spacing.
- The hero name may break into two lines: "Debangshu" / "Chakraborty". This is an intentional editorial line break on ≥768 px. At narrower widths, allow natural wrapping.
- Do not use uppercase for headings. Uppercase is reserved for mono labels of 12-14 characters or fewer.
- Letter-spacing on body text is 0. Never loosen body text to appear technical.
- `text-wrap: balance` may be applied to headings as progressive enhancement. `text-wrap: pretty` may be applied to paragraphs. The layout must remain correct without them.
- Disable hyphenation. Avoid rivers and awkward breaks by controlling measure.

### 4.3 Measure

| Context | Maximum width |
| --- | --- |
| Body prose | 68ch |
| Hero description | 46ch |
| Lead paragraph | 52ch |
| Case-study prose | 68ch |
| Captions | 60ch |
| Footer columns | 32ch |

On large screens, text must not stretch across the full container. Prose is capped at 68ch; the surrounding layout can be wider.

### 4.4 Font loading

- Self-hosted WOFF2 in `src/assets/fonts/`, imported so the build fingerprints them and rewrites URLs for the deployed base path. Licence files live in `public/fonts/licenses/`.
- Latin subset only. Use a subsetting tool during asset preparation; commit the resulting files.
- Files:
  - `space-grotesk-latin-var.woff2` (variable 300-700; used at 500/600)
  - `inter-latin-var.woff2` (variable 400-600)
  - `ibm-plex-mono-400-latin.woff2`
  - `ibm-plex-mono-500-latin.woff2`
- `font-display: swap` for all four.
- Preload only Space Grotesk and Inter. Do not preload both mono weights.
- Total font payload target ≤130 KB; hard limit 180 KB.
- Include OFL licence files in `public/fonts/licenses/` and reference them from the repository README.
- Fallback metrics must be checked for layout shift. If CLS exceeds 0.05, add `size-adjust`, `ascent-override`, or `descent-override` to the fallback `@font-face` definitions rather than hiding text.

---

## 5. Spacing and layout

The layout applies Swiss modernist discipline rather than decorative styling:

1. A strict 12-column grid and consistent container edges govern every desktop composition.
2. Left edges align across headings, body, rules, and metadata within a block.
3. Asymmetry is deliberate and balanced, not arbitrary; empty columns are structural.
4. Whitespace separates groups and establishes hierarchy; it is never used to fill a viewport.
5. Structure comes from alignment, rules, and type, not from boxes, shadows, or background changes.

### 5.1 Spacing scale

A 4 px base unit. Only these steps may be used for margins, padding, and gaps.

| Token | Value | Typical use |
| --- | --- | --- |
| `--space-1` | 4 px | Icon-to-label gap, dot-to-text |
| `--space-2` | 8 px | Inline gaps, tag separators |
| `--space-3` | 12 px | Compact stack, metadata rows |
| `--space-4` | 16 px | Paragraph spacing inside compact blocks |
| `--space-5` | 24 px | Component internal padding, grid gap on mobile |
| `--space-6` | 32 px | Project entry padding, card-free block spacing |
| `--space-7` | 48 px | Subsection spacing, large component gaps |
| `--space-8` | 64 px | Section internal separation |
| `--space-9` | 96 px | Large section separation |
| `--space-10` | 128 px | Maximum section padding |
| `--space-11` | 160 px | Hero top/bottom on very large screens only |

Section vertical rhythm: `padding-block: clamp(4rem, 9vw, 7.5rem)` (64-120 px). Hero: `padding-block: clamp(5rem, 12vh, 9rem) clamp(4rem, 8vh, 7rem)`.

No arbitrary values such as `margin-top: 37px`. If a visual adjustment is needed, use the nearest token and adjust line-height or border instead.

### 5.2 Container and grid

| Token | Value |
| --- | --- |
| `--container-max` | 1120 px |
| `--container-wide` | 1200 px |
| `--container-prose` | 68ch |
| `--gutter` | `clamp(20px, 5vw, 48px)` |
| `--grid-gap` | 16 px mobile / 24 px tablet / 32 px desktop |

Desktop layout uses a 12-column grid inside the container. Mobile is a single column. Do not introduce a second grid system.

Key desktop arrangements:

| Block | Columns |
| --- | --- |
| Hero text / meta panel | 1-7 / 9-12 (one empty column as a breathing gap) |
| Section header: index / title / intro | 1-2 / 3-8 / 9-12 |
| Project entry: index / main / meta | 1 / 2-9 / 10-12 |
| Log entry: date / main / tags | 1-2 / 3-9 / 10-12 |
| Skills: group label / items | 1-3 / 4-12 |
| About: prose / facts | 1-7 / 9-12 |
| Footer | 1-4 / 5-8 / 9-12 |

At widths below 1024 px, these collapse to stacked blocks. At 768-1023 px, two-column arrangements are allowed only where the content remains at least 280 px wide per column.

### 5.3 Alignment rules

- Left-align everything by default. No centred body copy, no centred section headers.
- Headings and body copy share a left edge within their block.
- Metadata columns align to the top of their row, not the baseline of the title.
- Section rules span the container width, not the viewport, unless explicitly full-bleed.
- Numbers and dates use tabular figures where supported: `font-variant-numeric: tabular-nums`.
- Do not use vertical centring for content blocks; it produces inconsistent rhythm as content grows.

### 5.4 Breakpoints

Mobile-first. The following minimum widths define layout changes:

| Name | Width | Changes |
| --- | --- | --- |
| `xs` | 320 px | Minimum supported width; single column |
| `sm` | 480 px | Larger type, two-up metadata rows if space allows |
| `md` | 768 px | Inline desktop navigation replaces the mobile menu; hero meta becomes a two-column list |
| `lg` | 1024 px | 12-column editorial layouts; sticky header remains 64 px |
| `xl` | 1280 px | Container caps at 1120 px; gutters grow |
| `2xl` | 1600 px | No further changes; background extends, content stays capped |

Do not add breakpoints for one-off fixes. Use intrinsic layout (`minmax`, `clamp`, wrapping) first.

---

## 6. Borders, surfaces, and shape

### 6.1 Border rules

| Token | Value | Usage |
| --- | --- | --- |
| `--border-hairline` | `1px solid var(--color-border)` | Section rules, list separators, image frames, header/footer |
| `--border-strong` | `1px solid var(--color-border-strong)` | Hover borders, body-link underlines |
| `--border-accent` | `2px solid var(--color-accent)` | Focus ring only |
| `--border-accent-left` | `2px solid var(--color-accent)` | Blockquote/callout left edge, maximum one per page section |

Rules:

- Borders are always 1 px except focus rings (2 px) and the rare blockquote accent (2 px).
- Do not use dashed or dotted borders except for the "in progress" status dot, which may use a hollow ring.
- Do not use borders on all four sides of a content block unless it is a code block or media frame.
- Section separators are full container-width hairlines. The first section after the hero uses a hairline; the footer uses a stronger hairline.
- No double borders: if two adjacent elements each have a top border, collapse or remove one.

### 6.2 Surfaces

- The page background is `--color-bg`.
- `--color-surface` is used for code blocks, the mobile menu panel, table headers, and inset notes. It must not be used to create floating cards.
- `--color-surface-raised` is used for inline code and hovered list rows.
- Surfaces have no shadow and at most a 1 px border.
- Do not alternate section backgrounds. The page is one continuous charcoal field; rhythm comes from rules and spacing.

### 6.3 Radii

| Element | Radius |
| --- | --- |
| Default | 0 |
| Code block, inline media, image frame | 2 px |
| Focus ring | 2 px |
| Status dot | 50% (circle only) |
| Tags | 0; tags are text, not pills |
| Buttons | None used; links are links |

No element may use a radius of 8 px or more. This is a hard rule.

### 6.4 Elevation

There is no elevation system. Nothing floats. Layering is expressed by:

1. Background shift (`bg` → `surface` → `surface-raised`).
2. A 1 px border.
3. Position in the type hierarchy.
4. Whitespace.

No `box-shadow` declarations are permitted. If a design feels flat, fix the spacing and typography rather than adding a shadow.

---

## 7. Engineering grid texture

The grid is a single, calm reference to engineering drawings. It appears **only in the homepage hero**. It should be barely noticeable at a glance and invisible while reading.

Specification:

- Two sets of 1 px lines, vertical and horizontal.
- Cell size: 64 px × 64 px.
- Colour: `rgba(230, 230, 225, 0.035)`.
- Implemented with CSS `repeating-linear-gradient` or two `linear-gradient` backgrounds on a pseudo-element.
- The pseudo-element is `position: absolute; inset: 0; pointer-events: none; z-index: 0;` with content above at `z-index: 1`.
- Mask: fade to transparent toward the bottom and both horizontal edges, so the grid never collides with the "Currently" strip or the viewport edge.
- The grid must not reduce text contrast. Verify the composite contrast of body text over the grid.
- No animation, no parallax, no mouse tracking.
- On mobile, keep the same cell size but reduce opacity to 0.03 if the grid feels noisy at small widths.
- The grid is decorative: `aria-hidden="true"` and not exposed to assistive technology.
- Subpages do not use the grid. Their page headers use hairlines and whitespace only.

Do not add coordinate labels, crosshairs, rulers, or "blueprint" annotations. Those move the design toward costume rather than editorial.

---

## 8. Iconography

- Inline SVG only. No icon font, no icon package.
- Stroke icons: 1.5 px stroke, round caps, 16 × 16 or 20 × 20 viewBox, `currentColor`.
- Filled icons are limited to status dots and the small brand mark.
- Required icons:
  - `arrow-right` for internal links
  - `arrow-up-right` for external links
  - `chevron-down` for the mobile menu summary
  - `rss` for the feed link
  - `github`, `linkedin`, `mail`, `file-text` for contact and footer links
- Icons are decorative when accompanied by a text label. Set `aria-hidden="true"` and `focusable="false"`.
- If an icon is the only content of a link, it must have an accessible name via visually hidden text or `aria-label`.
- Do not use emoji as icons in the interface. Emoji are also prohibited in content headings.

---

## 9. Motion and interaction

### 9.1 Motion tokens

| Token | Value | Usage |
| --- | --- | --- |
| `--duration-fast` | 120 ms | Colour and border transitions |
| `--duration-base` | 160 ms | Arrow movement, underline colour |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | All transitions |
| `--motion-distance` | 2 px | Maximum arrow translation |

### 9.2 Permitted motion

- Colour transitions on links, borders, and backgrounds.
- Underline colour transitions.
- A 2 px horizontal translation of an arrow on hover/focus of an arrow link.
- A 180° chevron rotation when the mobile menu opens or closes, disabled under reduced motion.
- The mobile menu opening and closing via native `<details>` behaviour. Do not animate the panel height.
- Native focus and selection behaviour.

### 9.3 Prohibited motion

- Entrance animations, scroll reveals, fade-ins on load, or staggered lists.
- Page transitions, view transitions, or route animation.
- Parallax, 3D tilt, cursor followers, or hover scaling.
- Auto-playing video, GIFs, or animated diagrams.
- Looping or blinking status indicators.
- Smooth scrolling. Anchor jumps are instant. `scroll-behavior: smooth` is not used.

### 9.4 Reduced motion

`@media (prefers-reduced-motion: reduce)` must:

- Set all transition durations to `0.01ms`.
- Disable transforms on hover/focus.
- Leave native `<details>` behaviour intact.
- Not hide content or change layout.

Because the system has no decorative motion, the reduced-motion experience should be visually identical, only instantaneous.

### 9.5 Hover, focus, and touch

- Hover styles are wrapped in `@media (hover: hover) and (pointer: fine)`. Touch devices must not depend on hover to reveal information.
- `:focus-visible` receives a 2 px accent outline with 2 px offset and 2 px radius.
- Never remove the focus outline without replacing it with an equally visible indicator.
- All interactive targets are at least 44 × 44 px where practical, and never below 24 × 24 px (WCAG 2.2 minimum). Inline body links are exempt from the target-size rule.
- Pressed/active states may reduce the arrow translation to 1 px or remove it. They must not change layout.
- Visited links are not styled differently. This avoids privacy leakage and keeps the palette stable.

---

## 10. Component styling foundations

This section defines visual rules shared by all components. Detailed props and behaviour are in [COMPONENT_SPEC.md](./COMPONENT_SPEC.md).

### 10.1 Header

- Height: 64 px on all breakpoints. Sticky at the top.
- Background: `--color-bg`, fully opaque. No blur.
- Bottom border: 1 px `--color-border`.
- Left: wordmark in Space Grotesk 15 px / 500, with a 4 px accent square before the name. The square is decorative.
- Right: navigation links in Inter 14 px / 500, gap 24 px. Active link is accent with a 2 px bottom border offset 20 px from the text baseline.
- Mobile (<768 px): wordmark plus a `Menu` summary with a chevron. The open panel uses `--color-surface`, 1 px border, full-width, and stacked 44 px rows.
- The header does not shrink or change opacity on scroll. No progress bar.

### 10.2 Section header

- Top hairline spanning the container.
- Padding-top: 32-48 px.
- A three-part row on desktop: mono index (`01`), heading, one-sentence intro. Index is `--color-text-secondary`; heading is `--color-text`; intro is `--color-text-secondary` at 17-18 px.
- Optional right-aligned action (for example `All projects →` or `RSS ↗`) sits on the heading baseline or at the end of the intro column. It must not float.
- On mobile: index above heading, heading, then intro. No horizontal action row; the action becomes a normal arrow link below the intro.
- Section index numbers use tabular figures. Two digits with a leading zero.

### 10.3 Project entry

Project entries are **not boxed cards**. They are rule-separated editorial rows.

- Top border: 1 px `--color-border`; last entry also has a bottom border or the section supplies one.
- Padding-block: 32 px desktop, 24 px mobile.
- Grid: index column, main column, meta column.
- Index: mono 12 px, secondary, two digits (`01`).
- Title: Space Grotesk 20-24 px, 500, text primary. The whole row is not a link; the title is the link. This keeps link text meaningful and avoids nested interactive content.
- Summary: 14-16 px, secondary, max 2 lines on the homepage, max 3 on the index.
- Stack: mono 13 px, secondary, items separated by ` · ` or a thin slash. Maximum three visible items plus `+N`.
- Status: dot plus label, mono 12 px. Always visible; never icon-only.
- Arrow: 16 px, secondary at rest, accent on hover/focus, translates 2 px.
- Hover: no background box. Title underline appears, arrow moves. Optionally, the row background shifts to `--color-surface` with a 24 px negative inline margin and matching padding; this is optional and must not cause layout shift. The default is no background shift.
- Focus: the title link receives the standard focus ring. The row itself is not focusable.

### 10.4 Log entry

- Top hairline, 24-32 px padding.
- Date: mono 13 px, secondary, `08 Dec 2026`, tabular.
- Title: Inter 500 17-18 px or Space Grotesk 20 px. Use Space Grotesk for consistency with project titles, but one step smaller.
- Description: 14-15 px secondary, max 2 lines on the index; omitted on the homepage.
- Tags: mono 12 px secondary, prefixed with `#` or separated by `/`. Tags are not links in v1.
- No thumbnail images in the log.

### 10.5 Status badge

- A 6 px circle plus a mono 12 px uppercase label.
- Active statuses (`in-progress`, `prototype`) use a filled accent dot.
- `shipped` uses a filled ivory dot.
- `paused` and `archived` use a hollow 1 px circle in `--color-border-strong`.
- The label carries the meaning. Colour and fill are secondary.
- Do not use a pill background, border, or badge shape.

### 10.6 Tags and stacks

- Plain text, never pills or chips.
- Mono 12-13 px, secondary.
- Separator: a middot with 8 px spacing, or a thin slash. Choose one and use it everywhere. The system uses ` · ` for inline stacks and `#tag` for log tags.
- Maximum three visible on cards; the full list appears on the detail page.
- Tags are not interactive. If tag pages are added later, the visual treatment must change to a link with an underline.

### 10.7 Links and arrow links

- Body links: text primary, 1 px underline in `border-strong`, underline offset 0.18em. Hover/focus: accent text and accent underline.
- Arrow links: text label followed by a 16 px arrow with an 8 px gap. Label uses Inter 500 or mono for metadata actions.
- External links use `arrow-up-right` and an accessible "opens in a new tab" note. Internal links use `arrow-right`.
- No button-shaped links. No filled accent buttons. The primary action is an arrow link with stronger weight, not a filled block.
- Do not underline navigation links at rest; use the active border instead.

### 10.8 Skills list

- A definition list, not a card grid.
- Group label: mono 12 px uppercase, secondary, left column.
- Items: Inter 15-16 px, text primary, separated by 8 px vertical rhythm or wrapping inline with 16 px gaps.
- Evidence links are inline, smaller (13-14 px), secondary, underlined. Example: `C` followed by `used in [project name]`.
- "Currently learning" is a separate final row, visually identical but with a mono label. No progress indicators.
- No logos. No brand-colour icons.

### 10.9 About and facts

- Two or three short paragraphs at 68ch maximum.
- A facts list on the right at desktop: mono labels, Inter values, separated by 1 px rules. Maximum four facts.
- No portrait in v1. If a portrait is added later, it must be a real photograph, square or 4:5, 1 px border, no duotone or hover effect. The layout must be specified before adding it.
- No pull quotes, no signature graphic, no "my story" heading.

### 10.10 Contact

- A large email link: Space Grotesk 24-32 px, text primary, underline in `border-strong`; hover accent.
- One short paragraph above it (≤80 words).
- Secondary links in a mono row or stacked list: GitHub, LinkedIn, RSS, and an optional Résumé when a PDF exists.
- No form, no input fields, no fake "availability calendar".
- The email address must be selectable text and a working `mailto:` link.

### 10.11 Footer

- Top border 1 px `--color-border-strong`.
- Three columns on desktop: identity and one-line description; navigation; external links.
- Bottom row: `© 2026 Debangshu Chakraborty`, `Built with Astro`, optional `Source`, and a `Back to top` link.
- Optional analytics line: `No cookies · Aggregate analytics` in 12 px secondary, only if analytics is enabled.
- Footer links use 14 px Inter or 13 px mono. No social icon-only row.
- The footer is not sticky and has no newsletter or CTA block.

### 10.12 Code blocks and inline code

- Code blocks: `--color-code-bg` background, 1 px `--color-border`, 2 px radius, 20 px padding, mono 13-14 px, line-height 1.6, horizontal scroll, no wrapping by default.
- A code block may include a filename or language label in a 12 px mono header row with a 1 px bottom border. No fake window controls.
- Syntax highlighting is generated at build time. The theme must map to the site palette:
  - background `#16191C` (`--color-code-bg`)
  - plain text `#E6E6E1`
  - comments `#6F767C`
  - keywords `#B7CFBB`
  - strings `#C9B99A`
  - numbers `#A9B7C6`
  - functions `#D8D8D2`
- Inline code: `--color-surface-raised`, 1 px border, 2 px radius, 0.9em mono, 0.15em horizontal padding. Do not use inline code for emphasis.
- Code blocks must not overflow the viewport. The scroll container must be keyboard-focusable (`tabindex="0"`) with an accessible label such as "Code sample, scrollable".
- No copy button in v1. It requires JavaScript and adds little value for short excerpts.

### 10.13 Figures and media

- Images: 1 px `--color-border`, 2 px radius, max-width 100%, height auto.
- Captions: mono 12 px, secondary, max 60ch, 8 px below the image, prefixed with `Fig. 01 — ` on project pages.
- Screenshots must show real output. Crop browser chrome unless it is relevant.
- SVG diagrams: hand-authored, using the site palette, 1.5 px strokes, 12 px mono labels. They must have a text alternative and a caption. Do not use screenshots of diagrams when an SVG is possible.
- No image hover effects. No lightbox in v1.
- Above-the-fold pages must not depend on a large image. The homepage has no hero image.

### 10.14 Tables

- Used only for genuinely tabular content, such as benchmark results or comparison data.
- Full-width, 1 px top and bottom rules, 1 px row separators.
- Header: mono 12 px uppercase, secondary, 12 px vertical padding.
- Cells: 14-15 px, 12-16 px padding, left-aligned, top-aligned.
- No zebra striping. No vertical borders.
- On mobile, wrap in a horizontally scrollable region with an accessible label. Do not collapse into cards.

### 10.15 Blockquotes and notes

- Blockquote: 2 px left accent border, 24 px left padding, secondary text, no italic, no quotation marks added by CSS.
- Inline note: 1 px border, surface background, 16-20 px padding, no icon, no coloured background. Used sparingly for "Repository private" or benchmark context.
- No "tip", "warning", or "success" callout variants. One note style only.

### 10.16 Empty states

- Left-aligned, no illustration, no emoji.
- Mono label `EMPTY` or `IN PROGRESS` in secondary 12 px.
- One sentence explaining the state, and one arrow link to the most useful next step.
- Never use fake skeleton cards or placeholder projects.

### 10.17 404

- Mono kicker `404 / NOT FOUND`.
- Space Grotesk title, one sentence, three text links: Home, Projects, Log.
- No terminal joke, no ASCII art, no animated glitch.

---

## 11. Accessibility rules

These are visual-system requirements, not optional polish.

1. Colour is never the only carrier of meaning. Status has a text label; links have underlines or arrows.
2. Focus is always visible: 2 px accent outline, 2 px offset. Do not use `outline: none` without a replacement.
3. Body text meets 4.5:1; large text and UI indicators meet 3:1. The contrast table in §3.2 is the reference.
4. Text must remain readable at 200% zoom and 320 px width without loss of content or horizontal scrolling, except for code blocks and tables which scroll within their own region.
5. Touch targets are at least 44 px where practical and never below 24 px.
6. Reduced motion is respected. No essential information is conveyed by motion.
7. The hero grid is decorative and hidden from assistive technology.
8. Images have meaningful alt text or are marked decorative. Captions add context, not duplicate alt text.
9. Headings follow a logical order. Do not skip from `h1` to `h3`.
10. The mobile menu uses native `<details>` semantics. Its summary is keyboard operable and labelled "Menu".
11. Code blocks that scroll horizontally are focusable and labelled.
12. The site remains usable with system fonts if webfonts fail.

---

## 12. Responsive visual adjustments

| Element | <768 px | 768-1023 px | ≥1024 px |
| --- | --- | --- | --- |
| Page gutters | 20-24 px | 32-40 px | 48 px |
| Hero name | Natural wrap, 44-56 px | Two-line break, 56-64 px | Two-line break, 64-72 px |
| Hero meta | Stacked 2-3 rows below the description | Two-column list | Right column, 3 stacked rows |
| Section header | Index above title; intro below | Index + title row; intro below | Three-column row |
| Project entry | Stacked; status above title or below summary | Index + main; meta below | Three-column row |
| Log entry | Date above title; tags below | Date + main; tags below | Three-column row |
| Skills | Stacked groups | Two-column groups | Label + items |
| About | Prose, then facts | Prose, then facts | Prose left, facts right |
| Footer | Stacked columns | Two columns | Three columns |
| Navigation | `Menu` disclosure | Inline links | Inline links |
| Code | 13 px, scroll | 13 px, scroll | 14 px, scroll |

No layout may introduce a horizontal scrollbar on the page itself at any width from 320 px to 1920 px.

---

## 13. Reference image analysis

### 13.1 Corpus

Six reference images were supplied in `references/`. They are analysed as inputs, not as a moodboard to copy. The goal is to extract layout, typographic, colour, spacing, component, navigation, and hierarchy principles, then reconcile them with the written brief.

| Ref | File | What it shows | Adopt | Reject |
| --- | --- | --- | --- | --- |
| A | `references/A.jpg` | Dark hero for `imjulien.dev`: centred oversized grotesk headline, perspective grid with circular nodes, tiny wordmark and "Let's talk" in the top corners, circular outline CTA, enormous negative space | Near-black/charcoal canvas; type as the primary visual; subtle grid texture; sparse top-corner navigation; generous whitespace | Centred hero composition; perspective grid and circular nodes; circular CTA button; headline scale that overwhelms supporting information |
| B | `references/B.jpg` | Collage of editorial portfolio screens: black/white layouts, huge display type ("Email"), index tables, thin rules, full-bleed photography, asymmetric image grids, small mono metadata | Editorial index rows; thin horizontal rules; dramatic display/body contrast; metadata columns; asymmetry; type-led layouts | Pure white/black extremes; image-heavy collage as the primary structure; photography used as decoration; inconsistent type systems across screens |
| C | `references/C.jpg` | Dark portfolio hero for "JOHN DOE.": faint square grid, neon-yellow accent, outlined pill ("PORTFOLIO 2025"), enormous condensed uppercase name, tiny top-left name and top-right "MENU", short paragraph set against a vertical accent rule, yellow strip at the bottom | Faint square grid; oversized name as anchor; mono label; small top-corner navigation; vertical accent rule for supporting copy; one accent colour | Neon yellow; outlined pill badge; all-caps name; yellow page strip; accent used as a large fill; hero that leaves no room for technical context |
| D | `references/D.jpg` | IBM Quantum documentation: dark neutral UI, top tab navigation with blue active underline, large light heading, short intro, card grid with one purple gradient card and icon cards, second card section below | Dark neutral surfaces; clear section hierarchy; readable body size; generous section spacing; restrained top navigation | Gradient card; icon-card grid; card-based information architecture; purple gradient; decorative icons; SaaS dashboard feel |
| E | `references/E.jpg` | "SNT 2" black panel over a forest photograph: huge white display type, top meta line, WORK / INDEX / ABOUT navigation, large "INDEX" and "SCROLL" labels, a numbered index table with year, title, location, and name columns, thin rules | Index-as-interface; numbered rows; metadata columns; huge display type as an anchor; high-contrast panel; thin rules; top meta line | Photographic backdrop; scroll indicator; pure black panel; index density that would overwhelm a student portfolio |
| F | `references/F.jpg` | IBM Plex Mono specimen on black: three-column metadata layout ("Dates", "Sources", "Disclaimers"), mono type at three sizes and opacities, a small dash accent | Mono metadata hierarchy; columnar label/value facts; hierarchy through size and opacity; three-column factual layout | Pure black; mono for body copy; low-contrast grey text for essential information; type-specimen density |

No reference site's layout, copy, logo, imagery, code, or distinctive composition is reproduced. The system below is a new synthesis built from the site's own content model and tokens.

### 13.2 Requested synthesis

The target feeling is **a personal engineering notebook combined with a polished professional portfolio**, not a generic developer landing page. Each reference contributes one principle, not a visual template.

| Ref | Contribution | How it appears in this system |
| --- | --- | --- |
| A | Subtle technical grid and dark engineering aesthetic | Charcoal canvas, 1 px hairlines, mono metadata, and a flat 64 px grid at 3.5% opacity in the hero only. No perspective grid, circular nodes, or circular CTA. |
| B | Swiss modernist layout, whitespace, and grid discipline | A strict 12-column desktop grid, consistent left edges, asymmetric balance, a 4 px spacing scale, and large section gaps. Structure comes from alignment and rules, not boxes. No collage or photo-led composition. |
| C | Typography-driven personal identity | The name is the largest element, set in Space Grotesk over two lines, with a small mono eyebrow and sparse top-corner navigation. One accent is used sparingly. No neon yellow, pill badge, all-caps poster treatment, or page strip. |
| D | Structured technical information | Clear section hierarchy, concise intros, label/value metadata, facts lists, comparison tables, and readable 16-17 px body text. No gradient cards, icon grid, or dashboard chrome. |
| E | Minimal project index and portfolio presentation | Projects and posts use numbered or dated rows with status, stack, and metadata columns. A dedicated projects index presents the full set without cards or thumbnails. No photographic backdrop or scroll indicator. |
| F | Restrained monospace typography | IBM Plex Mono is limited to labels, dates, stacks, statuses, captions, and facts at 12-13 px. Hierarchy comes from size, spacing, and secondary colour. Mono is never used for body copy, and essential text never drops below AA contrast. |

### 13.3 Cross-reference findings

| Dimension | What the references consistently do | What this system adopts | What this system rejects |
| --- | --- | --- | --- |
| Layout and composition | Type is the main visual; navigation sits at the edges; large empty fields separate a few strong elements; index tables organise work | Asymmetric, type-led hero; edge-aligned wordmark and nav; numbered section headers; rule-separated project and log rows; generous section spacing | Centred hero stacks; equal-weight card grids; collage layouts; photo backdrops; full-viewport hero |
| Typography | Very large display type paired with tiny mono labels; strong scale contrast; metadata in columns | Space Grotesk at 44-72 px for the name; Inter for body; IBM Plex Mono for labels, dates, stacks, and facts; three-level hierarchy | 120-160 px poster type; all-caps headings; mono body paragraphs; more than three families; type that crowds out context |
| Colour | Mostly near-black/white, with one saturated accent in the strongest dark reference | Charcoal `#111315`, ivory text, muted grey secondary, sage accent; one accent used sparingly | Pure black; pure white; neon yellow; purple gradients; multiple accent hues; accent as a page strip |
| Spacing | Large outer margins; dense metadata rows; dramatic contrast between empty space and small text blocks | Strict 4 px scale; 64-120 px section rhythm; generous hero margins; compact metadata with 1 px rules | Arbitrary spacing; cramped body copy; decorative empty space without hierarchy |
| Component styling | Flat surfaces, thin rules, index rows, minimal chrome; occasional pill/circle/card treatments | Hairline rules; borderless editorial rows; 0-2 px radii; mono status and tags; no shadows | Gradient cards; icon grids; pill badges; circular CTA buttons; glass panels; floating cards |
| Navigation | Very few items at the top corners; text-only; current state is quiet | Wordmark left; five text links right; 64 px sticky header; accent active underline; native mobile disclosure | Two-item/MENU-only desktop navigation; mega menus; animated underlines; icon-only nav |
| Visual hierarchy | One dominant name or headline; metadata recedes; the eye moves from type to index to detail | Name first; focus statement second; projects and log as evidence; skills and About as support; contact as the final action | Competing CTAs; multiple accent colours; badge clutter; equal visual weight for every section |

### 13.4 Principles adopted

1. **Type is the primary visual.** The hero name is the largest element on the site. No hero image competes with it.
2. **The index is an interface.** Projects and log posts are presented as numbered or dated rows with metadata columns, not as boxed cards.
3. **Rules create structure.** Hairlines, alignment, and whitespace do the work that shadows and cards do in generic portfolios.
4. **Mono is metadata.** Labels, dates, stacks, statuses, and facts use IBM Plex Mono at small sizes. Body copy never does.
5. **One accent.** The sage accent corresponds to reference C's single-accent logic, but is desaturated to match the brief.
6. **A grid is texture, not decoration.** The hero grid echoes A and C, but is flat, static, and subtle rather than perspective or animated.
7. **Navigation is sparse and edge-aligned.** Wordmark left, five text links right, no icons.
8. **Whitespace is structural.** Large gaps separate sections; tight gaps group metadata. The contrast is deliberate.
9. **Asymmetry creates hierarchy.** The hero uses a text/meta split rather than a centred stack, borrowing the editorial asymmetry of B and E.
10. **Facts belong in columns.** The label/value layouts in E and F inform `MetaList` and `FactsList`.

### 13.5 Deliberate divergences

| Reference pattern | Why it is not adopted |
| --- | --- |
| Centred hero (A) | A centred stack weakens the asymmetric editorial hierarchy and leaves less room for technical metadata. The name stays large but sits left, with facts on the right. |
| Perspective grid and circular nodes (A) | Decorative geometry adds noise and risks a "hacker" aesthetic. The system uses a flat 64 px grid at 3.5% opacity. |
| Circular CTA button (A) | A circular button is a strong stylistic gesture that does not scale to the five primary actions and reads as a landing-page device. Arrow links are used instead. |
| Neon yellow accent (C) | It conflicts with the brief's restrained sage accent and dominates the page. The single-accent principle is kept; the hue is not. |
| Outlined pill badge (C) | Pills imply status chips or filters; this system uses plain mono labels and text statuses. |
| All-caps giant name (C) | All-caps display type reads as a poster and reduces legibility for a long name. Space Grotesk sentence case is used. |
| Gradient cards and icon grid (D) | They conflict with the no-gradient, no-card, no-icon-grid rules in this system. The dark surface and section clarity are kept; the card system is rejected. |
| Photographic backdrop (E) | It conflicts with the CSS-driven, content-first brief and introduces image weight, licensing, and contrast problems. |
| Scroll indicator (E) | It is unnecessary on a short hero and adds motion or decoration without information. |
| Pure black/white extremes (B, E, F) | The brief specifies dark charcoal and ivory/off-white. Pure black and pure white are prohibited for surfaces and body text. |
| Mono body copy (F) | Mono is reserved for metadata and code. Long-form mono text is slower to read and would undermine the editorial body typography. |
| Oversized 120-160 px display type | The name is already the dominant element at 44-72 px. Larger type would crowd the meta panel, hurt small screens, and push the design toward a poster rather than a portfolio. |

### 13.6 Conflict policy

If a reference suggests a pattern that conflicts with this system:

1. Identify the underlying principle (for example, "strong typographic hierarchy" or "index as interface").
2. Map it onto the existing tokens, components, and content model.
3. Do not import the literal styling if it requires a second accent, a radius above 2 px, a shadow, a gradient, a new typeface, or a photographic backdrop.
4. Record the decision in the PRD decision log and update this section.

The references inform the design; they do not override coherence. No reference is copied literally.

---

## 14. Visual QA checklist

Use this checklist before accepting any page or component.

- [ ] Background is `#111315`; no pure black or pure white.
- [ ] Body text uses `--color-text`; secondary text is only for non-essential metadata.
- [ ] Accent appears at most twice per viewport and never as a large fill.
- [ ] No gradients, glows, blur, or shadows.
- [ ] Radii are 0 or 2 px only.
- [ ] Section rhythm uses the spacing scale; no arbitrary pixel values.
- [ ] Headings use Space Grotesk; body uses Inter; metadata uses IBM Plex Mono.
- [ ] No more than four type sizes in one section.
- [ ] Prose is capped at 68ch.
- [ ] Hairlines align to the container, not the viewport.
- [ ] Project entries are rows, not floating cards.
- [ ] Status has a visible text label, not just a coloured dot.
- [ ] Focus is visible on every interactive element.
- [ ] Hover is not required to access information.
- [ ] Layout works at 320 px with no page-level horizontal scroll.
- [ ] The hero grid is subtle, static, and absent from subpages.
- [ ] Palette is limited to charcoal, ivory, muted grey, and sage; no second accent.
- [ ] The design applies principles from references A-F without copying a layout, logo, copy, image, or component.
- [ ] No fake terminal, decorative code, stock photo, or skill bar.
- [ ] The page looks like a technical publication, not a SaaS landing page.
