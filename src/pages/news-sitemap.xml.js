// Google News sitemap: articles of the last two days before the build.
import { getNews } from '../lib/posts.js';
import { SITE } from '../lib/site.js';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const GET = () => {
  const recent = getNews().filter((p) => Date.now() - p.date < 2 * 864e5);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${recent.map((p) => `<url><loc>${SITE.url}${p.url}</loc><news:news><news:publication><news:name>${SITE.name}</news:name><news:language>en</news:language></news:publication><news:publication_date>${p.date.toISOString()}</news:publication_date><news:title>${esc(p.title)}</news:title></news:news></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
