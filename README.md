# Debangshu Chakraborty — Portfolio

Static portfolio built with Astro and deployed to GitHub Pages.

## Read first

Implementation progress is tracked in [`state.md`](state.md). Every agent must read it before editing.

## Commands

```powershell
npm ci
npm run dev
npm run typecheck
npm run check
npm run build
npm run preview
```

## Structure

- `src/components/` — presentational components only.
- `src/content/` — Markdown/MDX content collections.
- `src/data/` — typed site data and navigation.
- `src/layouts/` — page shells.
- `src/lib/` — pure helpers (paths, content queries, dates, reading time).
- `src/pages/` — routes and composition.
- `src/styles/` — tokens and global styles.
- `src/assets/` — imported images and fonts.
- `public/` — static files copied as-is.
- `docs/spec/` — source specifications.
- `docs/IMPLEMENTATION_PLAN.md` — ticket execution plan.
- `references/` — visual references; read-only.

## Local development

```powershell
npm install
npm run dev
```

The site is designed to work under both `/` and `/portfolio/`. Set `BASE_PATH` and `SITE_URL` when verifying a production-like build.

```powershell
$env:BASE_PATH="/portfolio"
$env:SITE_URL="https://debangshuc.github.io"
npm run build
npm run preview
```
