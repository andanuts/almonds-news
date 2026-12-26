import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts.js';
import { SITE } from '../lib/site.js';
export const GET = (c) => rss({ title: SITE.name, description: SITE.description, site: c.site, trailingSlash: false, customData: '<language>en</language>', items: getPosts().map((p) => ({ title: p.title, description: p.summary, pubDate: p.date, link: p.url })) });
