# Netlify deployment

Build with Node 22, `npm ci` and `npm run build`. Use `out/` as the publish directory. The build generates width variants before export, then outputs flat static HTML and hashed assets. Verify direct URLs for a service, a gallery category and a Journal article. Request a random path and confirm a 404 response. Preserve flat route handling and avoid a catch-all rewrite to the homepage.

The default canonical origin is the existing Netlify URL. The workspace can load a different origin from an ignored local environment file. Set `NEXT_PUBLIC_SITE_URL` explicitly when verifying a release from that workspace. When a custom domain is approved, use its HTTPS origin, configure domain redirects in Netlify, and verify slash and HTML aliases resolve consistently. The build writes 301 rules for exported HTML aliases and leaves the form definition and custom error page as static files. Use canonical forms in notifications and sitemaps. Confirm previews are excluded from indexing with Netlify’s preview controls.

The static hosting config defines immutable caching for hashed assets, same-origin form actions and protections against page framing and MIME sniffing. Confirm the applied headers, AVIF and XML content types on the authorized preview. [Netlify custom headers](https://docs.netlify.com/manage/routing/headers/) · [Redirect and 404 behavior](https://docs.netlify.com/manage/routing/redirects/redirect-options/)

For bookings, enable form detection and confirm `tvk-enquiry` appears in the dashboard. Confirm notification recipients, set `NEXT_PUBLIC_NETLIFY_FORMS_ENABLED=true` for the intended build context and submit one authorized test. Check both the browser’s acceptance message and dashboard delivery. The manual Instagram draft and telephone paths are always present. [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/)

Use `npm run preview` for local checks on port 4173. The local preview returns 405 for POST because it serves static files. Use an intercept to exercise response handling locally without sending enquiry data.
