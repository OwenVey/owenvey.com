# owenvey.com

Source for [owenvey.com](https://owenvey.com), my personal site. Built with [Astro](https://astro.build)
and served as static files from Cloudflare Workers.

## Running it

Needs Node 26+ and the [Vite+ CLI](https://viteplus.dev/guide/).

```sh
vp install
vp run dev           # localhost:4321
vp run build
```

Press Ctrl+C in the terminal running `vp run dev` to stop the server.

Deploy the prerendered site to Cloudflare with [Void](https://void.cloud/integrations/frameworks/astro).
Connect your Cloudflare account once, then build and deploy:

```sh
vp exec void connect --platform cloudflare
vp run deploy
```

Astro writes the static site to `dist/`. Void takes the Worker name and custom
domains from `void.config.ts`.

## Code checks

Run `vp check` for formatting, linting, and TypeScript checks. Use `vp fmt` to
format supported files (including `.astro` templates) and `vp lint` to run
linting on its own. Oxlint does not lint `.astro` templates directly.

## Updating

Site copy lives in [`src/content.ts`](src/content.ts). Images, the résumé and the link-preview image
are in `public/`.

- The link-preview image is built from [`scripts/og-image.html`](scripts/og-image.html): edit it, then
  run `vp run og` (needs Google Chrome) to regenerate `og.jpg`. Keep it under about 300 KB, or
  WhatsApp won't show it.
- Set the PDF title and author when exporting the résumé, because Google shows them in search results.
- Images are cached for a week, so rename a replaced image if it needs to show up right away.

## License

The code is here to look at and learn from. The writing, photos and logos are mine, so please don't
reuse them.
