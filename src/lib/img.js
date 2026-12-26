import fs from 'node:fs';
import IMG from './images.json';
const commons = (f) => encodeURIComponent(f);
let local = {};
try { local = JSON.parse(fs.readFileSync('src/lib/local-images.json', 'utf8')); } catch { /* photos are then loaded from Wikimedia Commons */ }
export function getImg(key) {
  const i = IMG[key];
  if (!i) return null;
  const src = (w) => local[`${key}-${w}`] || `https://commons.wikimedia.org/wiki/Special:FilePath/${commons(i.f)}?width=${w}`;
  return { ...i, src: src(1280), srcset: `${src(960)} 960w, ${src(1280)} 1280w`, height: Math.round(1280 * i.h / i.w), page: `https://commons.wikimedia.org/wiki/File:${commons(i.f)}` };
}
