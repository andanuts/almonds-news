import fs from 'node:fs';
import path from 'node:path';
import { load as yamlLoad } from 'js-yaml';
import { marked } from 'marked';
const DIR = path.resolve('content/posts');
// Posts with "review: true" wait for the editor's approval. They appear only in a preview build (PREVIEW=1).
const PREVIEW = process.env.PREVIEW === '1';
let cache;
export function getPosts() {
  if (cache) return cache;
  cache = fs.readdirSync(DIR).filter((f) => f.endsWith('.md')).map((f) => {
    const m = fs.readFileSync(path.join(DIR, f), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const data = yamlLoad(m[1]);
    const html = marked.parse(m[2]).replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>');
    const slug = f.replace(/\.md$/, '');
    const kind = data.kind === 'guide' ? 'guides' : 'news';
    const date = new Date(data.date);
    return { ...data, slug, kind, url: `/${kind}/${slug}`, date, updatedDate: new Date(data.updated || data.date), parts: html.split(/<!--chart:([\w-]+)-->/), words: m[2].split(/\s+/).length, author: data.author || 'med-adel' };
  }).filter((p) => PREVIEW || !p.review).sort((a, b) => b.date - a.date || (a.order || 99) - (b.order || 99));
  return cache;
}
export const getNews = () => getPosts().filter((p) => p.kind === 'news');
export const getGuides = () => getPosts().filter((p) => p.kind === 'guides');
export const fmtDate = (d) => d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
