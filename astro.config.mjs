// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://owenvey.com',
  // Fully static site: no sessions (avoids a KV binding) and no runtime image
  // transforms (avoids an Images binding). The headshot is pre-optimized in public/images.
  session: false,
  adapter: cloudflare({ imageService: 'passthrough' }),
  // Icons are inlined as SVG at build time: Lucide for UI, Tabler for brand logos.
  integrations: [icon()],
});
