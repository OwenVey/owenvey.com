import { defineConfig } from 'void/config';

export default defineConfig({
  cloudflare: {
    name: 'owenvey-com',
    workers_dev: false,
    preview_urls: true,
    compatibility_date: '2026-11-27',
    compatibility_flags: ['global_fetch_strictly_public', 'nodejs_als'],
    routes: [
      {
        pattern: 'owenvey.com',
        custom_domain: true,
      },
      {
        pattern: 'www.owenvey.com',
        custom_domain: true,
      },
    ],
    assets: {
      not_found_handling: '404-page',
    },
    observability: {
      enabled: true,
    },
  },
  routing: { notFound: '404-page' },
});
