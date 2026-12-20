# The Visual Kaarigar design review

[Local production preview](http://127.0.0.1:4318/) · [Initial audit](AUDIT.md) · [Component approval report](APPROVAL.md)

## Design and interaction

- **Typography.** Barlow Condensed 600 is the display face, with its 500 Italic cut for existing emphasis. Poppins remains the text and interface face. The local WOFF2 display files total about 46 KB. Responsive tokens cover hero, page, section, supporting heading, project, prose, navigation, button and caption sizes. The contrast between the upright and italic display styles carries through the homepage, work, services and the other page templates. [Barlow Condensed license and family](https://fontsource.org/fonts/barlow-condensed/about)
- **Layout.** The cream and olive palette remains central. Layered ivory light and mist sit behind the shared content shell. The editorial grid uses 12 columns at desktop, eight at tablet, and four on mobile, with section padding scaled to the available width.
- **Hero.** The opening photograph comes from The Yellow Diary Live. The imagery crossfades to TVK's Portraits in Ivory and Celebration in Song work. The opening photograph is high priority. Alternate images load after the opening settles on a suitable connection and the rotation stops offscreen. The headline, description, studio intro, replay and booking destinations remain available. The former hero photo remains in the project library and existing portfolio.
- **Motion.** The homepage has a letter-staggered opening and word-level reveals on selected headings. The photos, service names and authorized logos move left to right in duplicated visual tracks. The tracks suspend offscreen and pause on pointer interaction. A shared Pause motion control persists the visitor's preference. Reduced-motion and unenhanced views provide native scrolling through the canonical items.
- **Services and work.** The home service index keeps every description, link and coverage disclosure. Desktop hover and keyboard focus crossfade the existing category photographs in a shared area. Touch layouts show the images inline. Work has an asymmetric opening pair and aligned supporting cards, with a visible URL-based category state and keyboard focus.
- **Booking.** The floating Book a Shoot control opens the existing booking page after the opening scrolls out. It yields around gallery and portfolio grids, enquiry sections and the footer. The form keeps its validation and contextual project/service selections.

## Captures

| View | Before | Final |
| --- | --- | --- |
| Homepage desktop, 1440 px | [Before](before/home-1440.jpg) | [Final](review/home-1440.jpg) |
| Homepage mobile, 390 px | [Before](before/home-390.jpg) | [Final](review/home-390.jpg) |
| Work desktop | [Before](before/work-1440.jpg) | [Final](review/work-1440.jpg) |
| Work mobile | [Before](before/work-390.jpg) | [Final](review/work-390.jpg) |
| Portfolio grid desktop | | [Final](review/portfolio-1440.jpg) |
| Homepage service preview | | [Hover state](services-hover-1440.jpg) |
| Hero editorial frame | | [Second image](hero-editorial-frame.jpg) |

## Modified source files

| Area | Files |
| --- | --- |
| Shared layout and styles | app/layout.tsx, app/page.tsx, app/work/page.tsx, app/editorial.css, app/motion.css |
| Hero and home sections | components/home/StudioHeroStory.tsx, components/home/StudioHeroStory.module.css, components/home/HeroPhotoSequence.tsx, components/home/ServiceExplorer.tsx, components/home/ClientBrands.tsx, components/home/SelectedWork.tsx |
| Shared controls | components/motion/KineticText.tsx, components/motion/Marquee.tsx, components/motion/MotionPause.tsx, components/ui/image-stream-hero.tsx |
| Navigation and portfolio | components/layout/FloatingBooking.tsx, components/layout/FooterFilm.tsx, components/work/Portfolio.tsx |
| Fonts | public/fonts/barlow-condensed-600.woff2, public/fonts/barlow-condensed-500-italic.woff2, public/fonts/OFL-Barlow-Condensed.txt |

## Asset requirements

The homepage uses the existing published photo library for its showreel sequence. An approved TVK multi-project reel would be needed to switch that sequence to video. Optional background sound is disabled pending an original or licensed ambient track cleared for website use. The local review runs the site's Instagram draft enquiry path.

## Verification

- Production build, TypeScript validation, ESLint and static export audit passed. The export includes 65 HTML files, 42 sitemap URLs, 4,949 link references and 2,303 media references. [Export audit](export-audit.json)
- The responsive matrix covered 64 pages at 320, 375, 390, 768, 1024, 1440 and 1920 px. It found no page-width overflow, broken rendered photos or browser page errors. [Responsive matrix](responsive-qa.json)
- Chromium, Firefox and WebKit passed 51 existing browser smoke interactions covering mobile navigation, gallery controls, Journal filters, theme and contextual bookings. Chrome also verified 13 redesign-specific interactions including automatic intro and skip, hero fit, crossfades, marquee motion, service previews, shared pause, booking, portfolio links and reduced-motion and no-script rendering. [Redesign interaction checks](interactions.json)
- The isolated Netlify-enabled build passed 10 enquiry checks with simulated responses, covering failures, retries, duplicate-submit prevention and accepted form data. [Enquiry checks](enquiry-checks.json)
- The before-and-after export comparison verified meaningful copy, headings, sections, existing links, form definitions and SEO markup across 65 HTML files. The authorized home photographic changes and new presentation controls were excluded from the comparison. [Content preservation](preservation.json)

Lighthouse 12.6.0 ran against the production homepage on the compressed local preview with the opening film enabled. Next.js reported 123 KB first-load JavaScript for Home and 119 KB for Work.

| Local lab metric | Desktop | Simulated mobile |
| --- | ---: | ---: |
| Performance | 100 | 89 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 0.76 s | 3.25 s |
| Cumulative Layout Shift | 0.001 | <0.001 |
| Total Blocking Time | 11 ms | 105 ms |

Mobile LCP remains the main performance limitation. The retained opening film transfers approximately 0.99 MB and was the largest request in both runs. [Lighthouse measurements](performance.json)
