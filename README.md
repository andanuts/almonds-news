# Almonds.news

Astro site, hosted on Cloudflare Workers. Every push to `main` puts the site online.

- **Articles:** `content/posts/*.md`. `kind: guide` makes a reference page. `review: true` keeps an article off the site until Med Adel approves it.
- **Monthly figures:** `src/data/position-report.json`. Update it once a month: the home page, the data page and the charts follow. Charts in an article: `<!--chart:monthly-->` (also `regions`, `destinations`, `varieties`, `world-table`). Charts always show the latest figures, so an older article must be given its own table before the file is updated.
- **Report dates:** `src/data/calendar.json`.
- **Photos:** `src/lib/images.json`, with credit and licence. They are copied from Wikimedia Commons during the build.
- **Sections, authors, form key:** `src/lib/site.js`.
- **Sponsored article:** add `sponsor: Name`. A label is shown.

Commands: `npm run build`, then `npm run check`. Preview with articles waiting for approval: `PREVIEW=1 npm run build`.

Cloudflare settings: build command `npm run build`, deploy command `npx wrangler deploy`.
