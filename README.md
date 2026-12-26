# Almonds.news

Astro site, hosted on Cloudflare Workers. Every push to `main` puts the site online.

- **Articles:** `content/posts/*.md`. `kind: guide` makes a reference page. This repository is public: a draft waiting for approval is never committed here.
- **Monthly figures:** one file per Position Report, `src/data/reports/YYYY-MM.json`, same fields each month. Add a file, never replace one: the home and data pages take the latest. Charts in an article: `<!--chart:monthly-->` (also `regions`, `destinations`, `varieties`). A news article with a chart needs `report: YYYY-MM`, so its figures never move. `<!--chart:world-table-->` reads `world.json`.
- **Lead article:** `lead: true` puts it on top of the home page. The most recent one wins.
- **Report dates:** `src/data/calendar.json`.
- **Photos:** `src/lib/images.json`, with credit and licence. They are copied from Wikimedia Commons during the build.
- **Sections, authors, form key:** `src/lib/site.js`.
- **Sponsored article:** add `sponsor: Name`. A label is shown.

Commands: `npm run build`, then `npm run check`.

Cloudflare settings: build command `npm run build`, deploy command `npx wrangler deploy`.
