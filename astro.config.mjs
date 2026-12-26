import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { getPosts } from './src/lib/posts.js';
const dates = Object.fromEntries(getPosts().map((p) => [`https://almonds.news${p.url}`, p.updatedDate]));
export default defineConfig({
  site: 'https://almonds.news',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({
    filter: (p) => !/\/(thanks|404)$/.test(p),
    serialize: (item) => { const d = dates[item.url.replace(/\/$/, '')]; if (d) item.lastmod = d.toISOString(); return item; },
  })],
});
