export const SITE = {
  name: 'Almonds.news',
  url: 'https://almonds.news',
  tagline: 'California and world almond market news',
  description: 'Almond market news for buyers, importers and traders: California Position Reports, crop, exports, tariffs, grades and origins, with sources cited.',
  email: 'info@almonds.news',
  formKey: 'c6ede10b-6419-4601-b35c-1b546e62999e', // Web3Forms key, public by design: it can only send to our own inbox
};
export const AUTHORS = {
  'med-adel': { name: 'Med Adel', role: 'Editor' },
};
export const SECTIONS = {
  'market-reports': { name: 'Market reports', intro: "Each month's Almond Board of California Position Report, read for people who buy, sell and ship almonds." },
  'crop-and-weather': { name: 'Crop & weather', intro: 'Bloom, frost, water, acreage and harvest, from California first and from every origin that moves the market.' },
  'trade-and-tariffs': { name: 'Trade & tariffs', intro: 'Export flows, duties, quotas and import rules, market by market.' },
  'origins': { name: 'Origins', intro: 'California, Australia, Spain, Portugal, Chile and the other growing countries, covered in proportion to what they ship.' },
  'products': { name: 'Products', intro: 'Inshell, kernels and processed almonds: varieties, grades, sizes and forms.' },
};
export const NAV = [
  { href: '/news', label: 'News' },
  ...Object.entries(SECTIONS).map(([k, s]) => ({ href: `/section/${k}`, label: s.name })),
  { href: '/data', label: 'Data' },
];
