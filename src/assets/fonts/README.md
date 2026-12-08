# Self-hosted fonts

Latin-subset WOFF2 files used by the site. They are committed here so the build
fingerprints them and rewrites URLs for the deployed base path. No Google Fonts
or CDN requests are made.

| File | Family | Weight | Source package |
| --- | --- | --- | --- |
| `space-grotesk-latin-var.woff2` | Space Grotesk | 300-700 variable | `@fontsource-variable/space-grotesk` |
| `inter-latin-var.woff2` | Inter | 100-900 variable | `@fontsource-variable/inter` |
| `ibm-plex-mono-400-latin.woff2` | IBM Plex Mono | 400 | `@fontsource/ibm-plex-mono` |
| `ibm-plex-mono-500-latin.woff2` | IBM Plex Mono | 500 | `@fontsource/ibm-plex-mono` |

The packages bundle the upstream SIL Open Font License 1.1 texts. The licence
files are published at `public/fonts/licenses/`:

- `space-grotesk-OFL.txt`
- `inter-OFL.txt`
- `ibm-plex-mono-OFL.txt`

Total font payload: 97.75 KB (target <=130 KB, hard limit 180 KB).
