# Debangshu Chakraborty — Portfolio

Static portfolio built with Astro and deployed to GitHub Pages.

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
- `src/assets/fonts/` — self-hosted Latin WOFF2 files (Space Grotesk, Inter, IBM Plex Mono).
- `public/fonts/licenses/` — SIL OFL 1.1 licence texts for the self-hosted fonts.
- `public/` — static files copied as-is.

Planning documents, the implementation ledger, and visual references are kept
local and are intentionally excluded from the repository.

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

## Deployment

GitHub Pages deploys run from [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

- **Push to `main`:** installs dependencies, runs `npm run typecheck` and
  `npm run check`, builds with `SITE_URL` and `BASE_PATH`, uploads `dist/`, and
  deploys with the official GitHub Pages actions.
- **Pull requests:** run the same install/typecheck/check/build steps and do not deploy.
- **Runtime:** Node 22 with npm cache; one concurrent Pages deployment, newer
  runs cancel in-progress ones.
- **Permissions:** `contents: read`, `pages: write`, `id-token: write`; no
  extra secrets.
- **Environment:** the deploy job targets the `github-pages` environment.

Required repository variables (Settings → Secrets and variables → Actions →
Variables):

| Variable | Value |
| --- | --- |
| `SITE_URL` | `https://debangshuc.github.io` |
| `BASE_PATH` | `/portfolio` |

The workflow falls back to these values when the variables are unset.

GitHub Pages is configured with **Settings → Pages → Source: GitHub Actions**.
The site serves from `https://debangshuc.github.io/portfolio/`.
