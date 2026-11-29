# Maintaining TVK photography

Keep originals in `images/`. Public pages use curated WebP derivatives in `public/media/projects/` and smaller WebP gallery thumbnails in `public/media/thumbs/`.

For a new image:

1. Choose the real project and a confirmed category.
2. Prepare a display image, preserving the photograph's natural proportions. Keep a smaller thumbnail for gallery grids.
3. Save the display image under `public/media/projects/<project-slug>/<filename>.webp`.
4. Save its thumbnail under `public/media/thumbs/<project-slug>--<filename>.webp`.
5. Add its filename, width, height, descriptive alternative text and optional focal point to `content/client-projects.ts`.
6. Review the original/curated manifests and update unresolved associations manually when the original is confirmed.
7. Build and run `npm run check:export`, then inspect the project and gallery on desktop and mobile.

Do not infer an event type from a service list. A family portrait is not automatically a baby shower; a gathering is not automatically a birthday. Categories without appropriate photographs have an intentional empty state.

The original `logo.jpeg` is retained. Header/footer assets are derived from that logo and retain their proportions. The source GIF remains in `images/`, but no preloader runs on the website.

Use [TVK_IMPLEMENTATION_REPORT.md](TVK_IMPLEMENTATION_REPORT.md) for the complete manifest fields, scripts and current content status.
