# The Visual Kaarigar

TVK photography and film portfolio built with Next.js 14, React and TypeScript. The current design is **The Art of Seeing**: ivory and olive, actual client photography, a browsable gallery and direct founder contact.

## Run

```sh
npm install
npm run dev
```

For the production preview:

```sh
npm run build
npm run check:export
npm run preview
```

Open `http://127.0.0.1:4173`. This project exports static files to `out/`; both `npm start` and `npm run preview` use the included static server.

If Node is not on PATH on this workstation, the installed binary is `C:\Users\ADMIN\AppData\Roaming\fnm\node-versions\v20.20.2\installation\node.exe`.

## Content

- Contact and navigation: `content/site.ts`
- Client collections: `content/client-projects.ts`
- Categories/services: `content/categories.ts`, `content/services.ts`
- Team, FAQs and testimonials: corresponding modules in `content/`
- Originals: `images/`
- Display images: `public/media/projects/`
- Small gallery images: `public/media/thumbs/`
- Theme/layout: `app/exhibition.css`

The studio intro plays once per browser-tab session when the homepage is the entry page. Enquiries prepare a message locally; the visitor sends it through Instagram or calls Kartik. There is no automatic form-delivery backend.

See [TVK_IMPLEMENTATION_REPORT.md](TVK_IMPLEMENTATION_REPORT.md) for the completed pages, image inventory, animation, verification evidence and remaining client content.
