# owenvey.com

Source for [owenvey.com](https://owenvey.com), my personal site. Built with [Astro](https://astro.build)
and served as static files from Cloudflare Workers.

## Running it

Needs Node 24+ and pnpm.

```sh
pnpm install
pnpm dev          # localhost:4321
pnpm build
pnpm run deploy   # not `pnpm deploy`, which is a built-in pnpm command
```

## Updating

Site copy lives in [`src/content.ts`](src/content.ts). Images, the résumé and the link-preview image
are in `public/`.

- The link-preview image is built from [`scripts/og-image.html`](scripts/og-image.html): edit it, then
  run `pnpm og` (needs Google Chrome) to regenerate `og.jpg`. Keep it under about 300 KB, or
  WhatsApp won't show it.
- Set the PDF title and author when exporting the résumé, because Google shows them in search results.
- Images are cached for a week, so rename a replaced image if it needs to show up right away.

## License

The code is here to look at and learn from. The writing, photos and logos are mine, so please don't
reuse them.
