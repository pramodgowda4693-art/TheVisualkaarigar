# Preview and deployment

This Next.js project uses `output: 'export'`. The production build is written to `out/`.

```sh
npm run build
npm run check:export
npm run preview
```

The preview runs at `http://127.0.0.1:4173`. Its local server supports clean URLs such as `/gallery` even when an output directory with category files also exists.

For public hosting, use a static host that serves the matching `.html` file for clean page URLs and `404.html` for missing pages. Preserve the `_next/` and `media/` paths. No hosting provider or public deployment is configured by this change.

Before public release, confirm the canonical domain in `content/site.ts` and review the client content notes in [TVK_IMPLEMENTATION_REPORT.md](TVK_IMPLEMENTATION_REPORT.md). The current inherited domain is `https://thevisualkaarigar.com`.

Phone and Instagram actions work without environment variables. The enquiry form prepares a message locally and does not submit to a server. Automatic enquiry delivery requires a separate approved backend/service; do not add client-side email-provider secrets.
