// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import flatSitemap from './integrations/flat-sitemap.mjs';

export default defineConfig({
  site: 'https://dallaspainhelp.com',
  trailingSlash: 'always',
  output: 'static',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    flatSitemap({
      site: 'https://dallaspainhelp.com',
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date('2026-07-10'),
      // /thank-you/ is disallowed in robots.txt, so it stays out of the sitemap
      exclude: ['/thank-you/'],
    })
  ]
});
