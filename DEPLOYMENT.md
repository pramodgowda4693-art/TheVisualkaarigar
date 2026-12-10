# Preview and deployment

This Next.js project uses `output: 'export'`. The production build is written to `out/`.

```sh
npm run build
npm run check:export
npm run preview
```

The preview runs at `http://127.0.0.1:4173`. Its local server supports clean URLs such as `/gallery` even when an output directory with category files also exists.

Netlify builds the static export with `npm run build` and publishes `out/`, as set in `netlify.toml`. The verified public base URL is `https://thevisualkaarigar.netlify.app`. Set `NEXT_PUBLIC_SITE_URL` at build time if an approved custom production domain takes over.

## Online enquiries

Phone and the Instagram draft work with the default configuration. Optional direct submission uses the `tvk-enquiry` form definition in `public/enquiry-form.html`.

1. Enable form detection in the Netlify project and deploy the form definition to a controlled preview.
2. Confirm `tvk-enquiry` appears under Forms, then build the preview with `NEXT_PUBLIC_NETLIFY_FORMS_ENABLED=true`.
3. Verify one authorized test submission in the preview’s Forms dashboard, including the project reference when applicable. Confirm the email notification destination with TVK before adding a notification.
4. Enable the same setting for production after approval. The form reports success after an accepted response and keeps the Instagram alternative available if delivery cannot be confirmed.

Project pages with unconfirmed publication rights remain excluded from the sitemap. Confirm permissions, the team imagery and review content before expanding their public use.
