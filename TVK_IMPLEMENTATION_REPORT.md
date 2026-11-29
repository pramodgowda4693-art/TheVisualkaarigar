# TVK — The Art of Seeing

Implementation date: 29 November 2026. This is the local Next.js project and client preview; no public deployment was performed.

## Completed

- Rebuilt the presentation around ivory, cream, olive and charcoal, with central theme tokens in `app/exhibition.css`. The default theme is light; visitor preferences persist.
- Replaced the congested layout with editorial typography, generous gutters, asymmetric photographs, clear section spacing and simple solid buttons. Removed the old gradient styles and unused presentation components.
- Retained the supplied logo, correctly proportioned in the header and footer. Created a browser icon from that same mark.
- Kept the preloader removed, following the explicit request in the conversation. The later attached brief's generic preloader section was not used to reverse that decision.
- Replaced stock and generated concept imagery in the live pages with actual TVK photographs. Removed fictional sample projects from the project data.
- Added founder **Kartik Shigli**, telephone **+91 63638 52527**, and **https://www.instagram.com/thevisualkaarigar.in/** to central content. General enquiry CTAs call Kartik; Instagram links open the supplied profile. Portfolio discovery links retain their meaningful destinations.
- Removed unverified email/social destinations, invented package inclusions, turnaround promises and placeholder individual team profiles. The team introduction describes the four-person collective, with the approved founder identified by name.
- Added an enquiry handoff that validates a brief, prepares a message, offers clipboard copying with a manual fallback, and links to Instagram or the supplied phone number. It does not claim that a message has been sent or a booking confirmed.

## Architecture and pages

Next.js 14 App Router, React, TypeScript and static export are retained. Existing Framer Motion is used by portfolio filtering; the scroll story uses native scrolling and requestAnimationFrame without additional animation libraries.

| Route | Purpose |
| --- | --- |
| `/` | Editorial hero, studio introduction, selected stories, photographic scroll story, service discovery, gallery preview, process, FAQ and direct contact |
| `/work` | Project portfolio with shareable category query parameters |
| `/work/[slug]` | 11 real project collections, lightbox, related work and previous/next navigation |
| `/gallery` | 56 curated photographs with progressive loading |
| `/gallery/[category]` | 11 category routes, accurate counts and useful empty states |
| `/services` | Commercial, event and celebration service groups |
| `/services/[slug]` | 10 service pages with specific scope discussions, related work where available, FAQs and enquiry actions |
| `/about` | Collective introduction, creative approach and founder contact |
| `/pricing` | Custom-quote process and service-specific enquiry links; no invented prices |
| `/contact` | Direct founder contact and enquiry preparation |
| `/book` | Existing booking route retained; service is preselected from the query string |
| `/privacy`, `/terms` | Factual website and booking information consistent with the implemented contact flow |
| `/thank-you` | Legacy URL retained with an explicit explanation that it does not confirm a submission |
| 404 and error boundary | Recovery paths for missing pages and rendering failures |

Service slugs preserve existing conventions: `commercial`, `corporate-events`, `food-beverage`, `weddings`, `live-concerts`, `celebrations`, plus `parties`, `receptions`, `baby-showers`, and `birthdays`.

## Shared components and content

Reused and improved `HeroScopedNavbar`, `MobileMenu`, `StudioBrand`, `ThemeToggle`, `PageMasthead`, `ProjectCard`, `Portfolio`, `ProjectGallery`, `ContactForm`, `FAQPreview`, `ProcessSteps`, `StudioStory`, and `Footer`.

New focused components include `ScrollStory`, `GalleryCollection`, `GalleryPreview`, `BookingEnquiry`, and `ClientVoices`. Testimonials render only when an entry is explicitly approved. There are no invented client quotes, ratings or logos.

Business details live in `content/site.ts`; service, category, team, FAQ, testimonial and project content remain in their corresponding `content` modules. Main styles are now `app/globals.css` and `app/exhibition.css`.

## Photography inventory

- **294 original files**, consisting of the downloaded photograph collection and the existing GIF.
- **262 unique file hashes**, with **32 duplicate files** identified. Originals were not deleted or modified.
- **56 curated photographs** across **11 real collections** are displayed. Categories with actual work include couples, portraits, live music, family celebrations and parties. Other categories have explicit empty states; unrelated photos are not relabelled as corporate, food, birthdays or receptions.
- `content/image-inventory.json` records original paths, hashes, dimensions, aspect ratios, duplicate references, classifications and links to derivatives when matched.
- `content/gallery-manifest.json` records the curated photo IDs, project/category associations, alternative text, dimensions, thumbnail and optimized paths, focal points and classification status.
- **48 derivative-to-original associations** were matched using image similarity. Eight exact original associations remain unresolved; the manifest explicitly retains `null` rather than inventing filenames. These eight photographs were visually inspected in the existing curated collection.
- Uncurated originals retain an explicit pending classification status. A service's availability is not treated as proof that a photograph belongs to that service.
- Created **112 WebP assets**: 56 display images and 56 thumbnails. The matched JPEG set totals **21,229,903 bytes**; the WebP set totals **13,064,856 bytes**, a measured **38% reduction**. Both originals and earlier JPEG derivatives remain available.
- Gallery thumbnails load progressively, starting with 18; the viewer uses the larger optimized image. Natural aspect ratios are preserved. The mobile hero uses a dedicated portrait photograph to keep faces in frame.

## Motion and accessibility

- Short, staggered hero entrance and restrained photograph hover scaling.
- A five-photograph fan, controlled scatter, curated stack, reopening arc and cinematic expansion over approximately 3.3 desktop viewport heights.
- Frame-rate-independent interpolation, clamped delta time, listener/frame cleanup, reverse scrolling and responsive recalculation. The motion does not intercept wheel or touch scrolling.
- Mobile and reduced-motion visitors receive ordinary static photograph compositions without the pinned sequence.
- The header hides while scrolling down beyond the hero and returns on upward scrolling. Focus and an open menu keep navigation available.
- Native modal dialogs support keyboard navigation, Escape, focus restoration and background scroll locking. Photo navigation also supports swipes.
- Visible focus treatment, skip link, real headings, labelled inputs, validation messages and native FAQ disclosure controls are present.

## Validation and screenshots

The production build, TypeScript and lint results and browser checks are recorded in the final verification below. Machine-readable evidence is in `artifacts/browser-qa.json` and `artifacts/export-audit.json`.

Responsive browser coverage includes 320×568, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080 and 844×390 landscape. Representative interior routes are also checked at 390 and 1440 pixels.

Screenshot files in `artifacts/` include `home-1440.png`, `home-390.png`, `home-768.png`, `work-1440.png`, `gallery-1440.png`, `services-1440.png`, `contact-1440.png`, `motion-stack.png`, and `gallery-dark-390.png`. These are actual browser captures, not design mockups.

Local unthrottled navigation timings are saved in `artifacts/local-timing.json`. They are development observations, not field Core Web Vitals. Lighthouse and real-world LCP/CLS/INP scores have **not** been measured or claimed.

## Content and configuration still needed

**Implemented, requiring client data:** the other three team members' approved names/roles/portraits; verified testimonials; client logos; confirmed prices/packages if public pricing is wanted; additional category-specific photographs; and a playable showreel if required. Empty content is omitted or clearly handled.

**External configuration:** no environment variables are required for the implemented phone/Instagram handoff. Automatic form delivery would require a chosen backend/provider, server-side validation and secure credentials. No email service or database is configured by this change. The privacy and booking pages describe the actual current flow; a detailed studio service agreement remains client business content.

**Before public deployment:** verify the canonical domain in `content/site.ts` (the inherited value is `https://thevisualkaarigar.com`), confirm any location claims before adding them, and set photograph `rightsApproved` flags only when public indexing is intended. Existing project indexing safeguards are retained. Instagram profile existence, phone-call completion and actual message delivery were not tested by contacting anyone.

## Reference review

The public [Framers homepage](https://www.framers.media/), [pricing page](https://www.framers.media/pricing/) and its navigation/booking presentation informed functional coverage. No competitor prices, testimonials or contact information were copied. Kickstart Creative Studio and the TVK Adobe Portfolio reference were inaccessible through the research tool; the Canva page returned no readable text. Local TVK assets and the supplied brief remained the content source.

## Maintaining the site

1. Keep original photographs in `images/`. Do not overwrite source photography with compressed copies.
2. Add a curated display image to `public/media/projects/<project-slug>/` and its smaller derivative to `public/media/thumbs/<project-slug>--<filename>.webp`.
3. Add the image's real description, dimensions and optional focal point to `content/client-projects.ts`. Use only confirmed categories and descriptive project names.
4. Update the manifests when adding media. `scripts/inventory-images.ps1` inventories originals and generates JPEG thumbnails from existing project JPEGs; `scripts/build-gallery-manifest.cjs` generates the curated manifest; `scripts/match-originals.ps1` records likely original associations. Review uncertain matches instead of treating similarity as conclusive provenance.
5. Change phone/Instagram details in `content/site.ts`. Edit services, FAQs, team profiles and approved testimonials in their respective content modules.
6. Run `npm run build`, `npm run check:export`, and `npm run preview`. The local preview is `http://127.0.0.1:4173`. `scripts/browser-qa.cjs` provides the Windows Chrome interaction checks.

## Final verification

- Production build succeeds, generating all 49 Next.js static entries, including framework and metadata outputs.
- Standalone TypeScript check passes.
- Standalone ESLint passes with no warnings or errors.
- Export audit checks **44 HTML documents** and **2,461 internal asset/link references** with **zero missing targets**.
- **66 browser checks pass**, including responsive layouts, forward/reverse scroll motion, project filters and refresh persistence, direct category URLs, empty states, progressive loading, lightbox keyboard/touch navigation, focus restoration/trapping, scroll locking, enquiry validation and contact links, clipboard fallback, mobile navigation, theme persistence, reduced motion and native FAQs.
- No runtime/network errors were recorded in the final browser run. The initially missing favicon was corrected.
- The live local preview at **http://127.0.0.1:4173/** was verified with HTTP 200 and opened in the user's browser.
- No automated email delivery, actual phone call, Instagram message, public deployment, Lighthouse score or field performance result is claimed.
