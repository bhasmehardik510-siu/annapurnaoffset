import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://annapurnaoffset.netlify.app',
  output: 'static',
  integrations: [sitemap()],
  image: {
    domains: [],
  },
  compressHTML: true,
});

