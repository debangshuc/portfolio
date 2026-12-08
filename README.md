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

## Deployment

GitHub Pages deploys run from [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

- **Push to `main`:** installs dependencies, runs `npm run check`, builds with
  `SITE_URL` and `BASE_PATH`, uploads `dist/`, and deploys with the official
  GitHub Pages actions.
- **Pull requests:** run the same install/check/build steps and do not deploy.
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

Before the first deploy, the repository owner must enable Pages once:

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.

Until that manual step is done, the workflow can build but deployment stays
blocked. The site then serves from
`https://debangshuc.github.io/portfolio/`.
