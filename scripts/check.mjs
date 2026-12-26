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
// Articles: sources, sections, frozen charts. Position Reports: complete and consistent.
const { load } = await import('js-yaml');
for (const f of fs.readdirSync('content/posts').filter((x) => x.endsWith('.md'))) {
  const [, y, body] = fs.readFileSync(`content/posts/${f}`, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/), d = load(y);
  if (d.review) say(f, 'draft waiting for approval: the repository is public, keep it out');
  if (!d.sources?.length && d.kind !== 'guide') say(f, 'no source');
  if (d.kind !== 'guide' && /<!--chart:(monthly|regions|destinations|varieties)-->/.test(body) && !d.report) say(f, 'chart without "report: YYYY-MM"');
  if (d.report && !fs.existsSync(`src/data/reports/${d.report}.json`)) say(f, `no data for report ${d.report}`);
  for (const k of ['title', 'summary', 'date', 'section', 'origin']) if (!d[k]) say(f, `missing ${k}`);
}
for (const f of fs.readdirSync('src/data/reports')) {
  const r = JSON.parse(fs.readFileSync(`src/data/reports/${f}`, 'utf8')), off = (a, b, t) => Math.abs(a - b) > t;
  for (const s of ['now', 'before']) {
    for (const k of ['shipments', 'exports', 'domestic', 'receipts', 'ytd', 'ytdExports', 'commitments', 'uncommitted']) if (!(r[k]?.[s] > 0)) say(f, `missing ${k}.${s}`);
    if (off(r.exports[s] + r.domestic[s], r.shipments[s], 2)) say(f, `exports + domestic is not shipments (${s})`);
    const c = s === 'now' ? 2 : 1;
    if (off(r.monthly.at(-1)[c], r.shipments[s] / 1e6, 0.06)) say(f, `last month of the chart does not match shipments (${s})`);
    if (off(r.monthly.reduce((t, m) => t + m[c], 0), r.ytd[s] / 1e6, 1)) say(f, `months do not add up to the season total (${s})`);
  }
}
console.log(`${files.length} pages checked, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
