# Website audit

The starting workspace builds as a Next.js 14 App Router static export. It uses Poppins WOFF2, Georgia, Tailwind and theme tokens, Framer Motion, CSS transitions and a custom native-scroll hero controller. Netlify serves the current homepage over HTTPS. The build published 57 local HTML files including the error page and Netlify form definition.

The source and compiled baseline were backed up to `%TEMP%/tvk-master-source-20261210075512` before application changes. The original local photo archive and existing production files were retained in place.

## Findings recorded before changes

- The static export is crawlable, with an existing sitemap and route canonicals. Many routes inherit identical social previews. Structured data is limited to one organization block and the sitemap has no rights-filtered image entries.
- The full home hierarchy, visual tokens, authored hero and intro, gallery library and service pages are already established. There is no Journal or editorial keyword map.
- The image optimizer is disabled in static export. Existing `sizes` hints do not cause responsive variants to load. Gallery thumbnails and full-size lightbox assets already have distinct URLs.
- The first-visit intro is skippable and bounded by a watchdog. It can still cover the hero for the duration of the authored film and competes with critical assets on some mobile connections.
- The gallery has accessible native dialog controls and empty category routes. Its filtering hides empty categories. The lightbox provides little feedback during a failed download.
- Booking relies on a Suspense boundary for query-based prefills. The direct form is opt-in and the Instagram path creates a manual draft. A denied or hung request needs clear recovery.
- The repo has no analytics setup beyond deployment notes. Dependency audit flags the framework and related packages. The deployed export has no Next.js request runtime.
- Prior audit artifacts predate this request. The paired runs for this request use the same local Chrome and Lighthouse version. See the optimization report for results.
