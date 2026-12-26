// One file per Almond Board Position Report: src/data/reports/YYYY-MM.json. The home and data pages use the latest one.
const files = import.meta.glob('../data/reports/*.json', { eager: true, import: 'default' });
export const REPORTS = Object.fromEntries(Object.entries(files).map(([k, v]) => [k.match(/([\d-]+)\.json$/)[1], v]).sort((a, b) => a[0].localeCompare(b[0])));
export const LATEST = Object.keys(REPORTS).at(-1);
export function getReport(key = LATEST) {
  if (!REPORTS[key]) throw new Error(`No Position Report data for ${key}`);
  return REPORTS[key];
}
