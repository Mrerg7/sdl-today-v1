import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://sdl.today',
  output: 'static',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      changefreq: 'weekly',
      priority: 1.0,
      lastmod: new Date('2026-09-28'),
    }),
  ],
  vite: {
    build: {
      assetsInlineLimit: 4096,
    },
  },
});
