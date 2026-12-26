// Copies the photos listed in src/lib/images.json from Wikimedia Commons into the build, so that the site serves them itself.
// If a download fails, the page falls back to the Commons address.
import fs from 'node:fs';
const IMG = JSON.parse(fs.readFileSync('src/lib/images.json', 'utf8'));
fs.mkdirSync('public/img', { recursive: true });
const map = {};
for (const [key, i] of Object.entries(IMG)) for (const w of [960, 1280]) {
  const file = `public/img/${key}-${w}.jpg`;
  try {
    if (!fs.existsSync(file)) {
      let r;
      for (let n = 1; n <= 4; n++) {
        r = await fetch(`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(i.f)}?width=${w}`, { headers: { 'User-Agent': 'AlmondsNewsBuild/1.0 (https://almonds.news; info@almonds.news)' }, signal: AbortSignal.timeout(20000) });
        if (r.status !== 429 && r.status < 500) break;
        await new Promise((ok) => setTimeout(ok, n * 4000)); // Commons limits how often it can be asked
      }
      if (!r.ok || !r.headers.get('content-type')?.startsWith('image/')) throw new Error(`HTTP ${r.status}`);
      fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
      await new Promise((ok) => setTimeout(ok, 400));
    }
    map[`${key}-${w}`] = `/img/${key}-${w}.jpg`;
  } catch (e) { console.warn(`[images] ${key} ${w}: ${e.message}, using Wikimedia Commons`); }
}
fs.writeFileSync('src/lib/local-images.json', JSON.stringify(map, null, 1));
console.log(`[images] ${Object.keys(map).length} files stored`);
