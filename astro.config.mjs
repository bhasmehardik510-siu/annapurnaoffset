import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://annapurnaoffset.anikamohite619.workers.dev',
  output: 'static',
  integrations: [sitemap()],
  image: {
    domains: [],
  },
  compressHTML: true,
});

