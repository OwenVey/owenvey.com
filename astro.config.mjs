// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://owenvey.com',
  // Inline the (small) stylesheet into each page, saving a render-blocking request.
  build: { inlineStylesheets: 'always' },
  // Tabler icons, inlined as SVG at build time; sitemap-index.xml for search engines.
  integrations: [icon(), sitemap()],
  // Geist and Geist Mono, self-hosted at build time. One variable file each covers every weight.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Geist',
      cssVariable: '--font-sans',
      weights: ['300 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    // Monospace for small "blueprint" labels: dates, tags, section numbers.
    {
      provider: fontProviders.fontsource(),
      name: 'Geist Mono',
      cssVariable: '--font-mono',
      weights: ['400 600'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
    },
  ],
});
