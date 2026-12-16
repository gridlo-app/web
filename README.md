# gridlo.app website

Static site for [gridlo.app](https://gridlo.app): the landing page, `/privacy` and `/support`, in English (`/`), Polish (`/pl`),
German (`/de`), Spanish (`/es`), French (`/fr`) and Japanese (`/ja`). Nuxt 4 + Nuxt UI, generated with `nuxt generate` and hosted on GitHub Pages.

Colours, fonts, palettes, icons and the logo come from the [`gridlo-app/design`](https://github.com/gridlo-app/design)
layer; this repo keeps no copies of them.

## Develop

```sh
cp .env.example .env   # GRIDLO_DESIGN=../design to use the local layer checkout
pnpm install
pnpm dev               # http://localhost:3000
pnpm lint
pnpm typecheck
pnpm i18n:check
pnpm generate          # static site in .output/public
```

## Where things are

| Path                     | What                                                                     |
|--------------------------|--------------------------------------------------------------------------|
| `app/app.config.ts`      | Store links: `stores.ios` / `stores.android`, `null` = "Coming soon"     |
| `i18n/locales/`          | Landing page texts, one file per language                                |
| `content/<locale>/*.md`  | Privacy policy and support pages; update `updated:` on every change      |
| `app/utils/samples.ts`   | Fixed sample tiles of the tracker cards                                  |
| `public/images/`         | Phone screen in the hero and the share card (EN, PL, DE, ES, FR, JA)     |
| `public/og/`             | Link preview images `og-<locale>.png` (1200×630, one per language)       |
| `public/og.png`          | Old English link preview, kept for links already shared                  |
| `public/badges/`         | Official store badges: `app-store-<locale>.svg`, `google-play-<locale>.png` (EN, PL; others use EN) |

Texts use a plain hyphen `-`, never `—` or `–` (CI checks `i18n/` and `content/`), and always say "gridlo.app".

## Deploy

A push to `main` runs `.github/workflows/deploy.yml`: lint, typecheck, translations, `nuxt generate` and GitHub Pages.
The design layer is taken from `github:gridlo-app/design#main`. `public/CNAME` sets the gridlo.app domain and
`public/.nojekyll` keeps Pages from skipping `_nuxt/`.

Pages settings: Settings → Pages → Source: GitHub Actions, custom domain `gridlo.app`, Enforce HTTPS.
