// Run after a build: broken internal links, missing or long titles and descriptions, H1 count, valid JSON-LD.
import fs from 'node:fs';
import path from 'node:path';
const files = fs.readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
let bad = 0; const say = (f, m) => { bad++; console.log(`${f}: ${m}`); };
const seen = {};
for (const f of files) {
  const h = fs.readFileSync(path.join('dist', f), 'utf8');
  const title = h.match(/<title>(.*?)<\/title>/)?.[1].replace(/&amp;/g, '&') || '', desc = h.match(/name="description" content="(.*?)"/)?.[1] || '';
  if (title.length > 75 || title.length < 10) say(f, `title ${title.length}: ${title}`);
  if (desc.length > 170 || desc.length < 30) say(f, `description ${desc.length}`);
  if (seen[title]) say(f, `same title as ${seen[title]}`); seen[title] = f;
  if ((h.match(/<h1/g) || []).length !== 1) say(f, 'needs exactly one h1');
  for (const m of h.matchAll(/ld\+json">(.*?)<\/script>/gs)) JSON.parse(m[1]);
  for (const m of h.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) { const u = m[1]; if (u === '/') continue; if (![u, `${u}.html`].some((x) => fs.existsSync(path.join('dist', x)))) say(f, `broken link ${u}`); }
}
console.log(`${files.length} pages checked, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
