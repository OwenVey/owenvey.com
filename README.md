# owenvey.com

My personal site: a single-page portfolio with experience, projects and a résumé download. Built with
[Astro](https://astro.build) as a fully static site and served from Cloudflare Workers static assets.

## Commands

Requires Node 24+ (pinned in `.node-version`) and pnpm.

| Command          | What it does                                               |
| :--------------- | :--------------------------------------------------------- |
| `pnpm install`   | Install dependencies                                       |
| `pnpm dev`       | Start the dev server at `localhost:4321`                   |
| `pnpm build`     | Build the site into `.cloudflare/output/`                  |
| `pnpm preview`   | Preview the production build locally                       |
| `pnpm run deploy` | Deploy to Cloudflare with the `cf` CLI (`pnpm deploy` is a built-in pnpm command) |

## Project layout

```text
src/
├── content.ts            All site copy: bio, experience, projects, links, SEO text
├── layouts/Base.astro    Page shell: <head>, fonts, theme script, the blueprint frame
├── pages/
│   ├── index.astro       Home page, plus its meta tags and JSON-LD
│   └── 404.astro         Not-found page (noindex)
├── scripts/theme-toggle.ts   Light/dark toggle with a circular view-transition reveal
└── styles/global.css     All styles: color tokens, grid, frame, motion
public/
├── _headers              Cache-Control rules for files in public/
├── images/               Headshot, company logos, project thumbnails
├── og.jpg                Link-preview image (1200×630)
└── resume.pdf            Downloadable résumé
astro.config.mjs          Astro config: Cloudflare adapter, fonts, icons, sitemap
cloudflare.config.ts      Worker config: domains, 404 handling, observability
```

## Editing content

Almost everything you'd want to change is in [`src/content.ts`](src/content.ts). A few assets live
outside it:

- **Project thumbnails**: each project's `image` is a path without an extension. Save the
  screenshot three times in `public/images/projects/`, as `.avif`, `.webp` and `.jpg` at 320×200
  (2× the 160px display size).
- **Company logos**: single-color SVGs in `public/images/logos/`. They're used as CSS masks and
  tinted with the job's `brand` color, so the SVG's own colors don't matter.
- **Headshot**: pre-sized files in `public/images/` (`headshot-480.{avif,webp,jpg}`, plus
  `headshot-960.jpg` for structured data). There's no build-time image processing.
- **Link-preview image**: `public/og.jpg`, 1200×630. Keep it under about 300 KB, or WhatsApp
  won't show it. If you change the file name, update `site.ogImage`.
- **Résumé**: replace `public/resume.pdf`. Set its PDF title and author when you export it (in
  LaTeX, `\hypersetup{pdftitle={Owen Vey — Résumé}, pdfauthor={Owen Vey}}`), because Google
  shows those in search results.

## Notes

- **Static only.** Sessions and runtime image transforms are turned off, so the Worker needs no
  KV or Images bindings. Unknown paths get `404.html` with a 404 status from the asset layer.
- **Fonts.** Geist and Geist Mono are self-hosted at build time through Astro's font API, with
  metric-matched fallbacks to avoid layout shift.
- **Theme.** With no saved choice the system setting wins. The toggle saves the choice to
  `localStorage`, and an inline script applies it before first paint. The `theme-color` meta tags
  follow the active theme.
- **Caching.** `/_astro/*` files have content-hashed names and are cached for a year. The rules in
  `public/_headers` cover the rest. Images are cached for a week, so a replaced image can take up
  to a week to reach returning visitors. Rename the file if it needs to show up right away.
- **Accessibility.** All motion is turned off under `prefers-reduced-motion`. White text on the
  orange `--accent` is 3.1:1, below WCAG AA for body-size text, a deliberate trade for the brighter color.
