// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://owenvey.com',
  // Fully static site: no sessions (avoids a KV binding) and no runtime image
  // transforms (avoids an Images binding). The headshot is pre-optimized in public/images.
  session: false,
  adapter: cloudflare({ imageService: 'passthrough' }),
  // Tabler icons, inlined as SVG at build time; sitemap-index.xml for search engines.
  integrations: [icon(), sitemap()],
});
