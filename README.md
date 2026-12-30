# AirRankWatch rebuild preview

This branch is a new, static implementation for the existing AirRankWatch project. It uses the logo and visual direction from the unfinished local `airankwatch` project dated 2026-08-13. That project's app page only rendered `Hello World`; it was not the source of the current production site.

## Implemented

- Free manual snapshot with brand, domain, category, and optional competitor inputs.
- Three editable prompts; manual service, date, answer, and citation recording.
- Counts derived only from answers and citations entered by the visitor.
- Downloadable JSON report with the underlying evidence.
- Methodology and tracker explanation pages, sitemap, and canonical links.

No model API, subscription, checkout, user account, or server-side storage is connected. The site makes no claim of automatic monitoring or live ranking.

## Local preview

Run `npm run build`, then serve `dist` with any static HTTP server. For example, `python -m http.server 4173 --directory dist`.

## Release boundary

This branch is for review. The existing production site must remain unchanged until routes, desktop and mobile behavior, measurement, legal copy, and payment claims are checked against the live product. Shipsite's repository binding points to `main`; merging this branch alone does not establish what code currently serves `airankwatch.xyz`.

