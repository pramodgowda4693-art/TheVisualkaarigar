# Website optimization report

The existing App Router site remains a static Netlify export. The upgrade retains the original routes, photography, mark, typography, themes, hero and page order. The Journal adds eight exported pages, including six guides and two index pages. It uses the existing palette and editorial typography, with credited illustrations where project photo reuse is pending.

## Changes and tradeoffs

- The AVIF and WebP pipeline prepares responsive sources for 123 existing images. It selects based on display width, keeps original URLs and separates the grid thumbnails from lightbox requests. Sampled output includes no EXIF, XMP or embedded colour profile metadata. Images are converted to sRGB.
- The authored intro fell from 2.76 MB to 0.99 MB. Eligible desktop first visits retain automatic playback. The phone hero opens directly and provides a play control. The footer loads its poster near the viewport and starts video when visible. The motion system keeps the existing native scrolling and adds menu, gallery, FAQ and card feedback.
- The booking form now occupies its final layout in the static HTML. Service and project preferences populate after hydration. The form gives explicit draft and response states and retains entered values on a failed online attempt.
- The patched Next.js 15 backport and Zod 4 preserve static export and React 18. The dependency audit reports zero advisories. The framework update brings the recorded first-load JavaScript from 149 kB to 164 kB for the homepage. Responsive image requests, the smaller intro and deferred media reduced actual navigation transfer.
- Metadata, social previews, sitemap, robots, structured data and static redirects cover the public site. Existing asset release flags determine portfolio indexing and inclusion in image-sitemap entries. The Journal and service pages link to each other and to the appropriate enquiry paths.

## Paired Lighthouse results

Lighthouse 12.6.0 ran with Chrome 158 on the same Windows workstation against saved static builds. The default mobile and desktop runs use Lighthouse’s simulated throttling and the uncompressed local preview for both builds. Each score is out of 100. A, BP and SEO denote accessibility, best practices and search optimization. LCP is in seconds, TBT is in milliseconds and CLS is unitless. The two Journal examples had no baseline.

| Page and preset | Performance before → after | A before → after | BP before → after | SEO before → after | LCP before → after | CLS before → after | TBT before → after |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage mobile | 74 → 74 | 100 → 100 | 100 → 100 | 100 → 100 | 6.80 → 6.31 | 0.0023 → 0.0022 | 34 → 46 |
| Homepage desktop | 94 → 96 | 100 → 100 | 100 → 100 | 100 → 100 | 1.61 → 1.35 | 0.0004 → 0.0004 | 0 → 0 |
| Gallery mobile | 74 → 80 | 96 → 100 | 100 → 100 | 100 → 100 | 4.73 → 4.84 | 0.1749 → 0.0000 | 13 → 123 |
| Gallery desktop | 97 → 98 | 96 → 100 | 100 → 100 | 100 → 100 | 1.27 → 1.08 | 0.0056 → 0.0004 | 0 → 0 |
| Booking mobile | 63 → 86 | 100 → 100 | 100 → 100 | 100 → 100 | 5.41 → 3.89 | 0.3404 → 0.0002 | 14 → 144 |
| Booking desktop | 95 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 0.99 → 1.03 | 0.1199 → 0.0008 | 0 → 4 |
| Journal mobile | 77 | 100 | 100 | 100 | 5.69 | 0.0000 | 115 |
| Journal desktop | 98 | 100 | 100 | 100 | 1.06 | 0.0004 | 0 |
| Restaurant article mobile | 80 | 100 | 100 | 100 | 5.02 | 0.0000 | 90 |
| Restaurant article desktop | 98 | 100 | 100 | 100 | 1.05 | 0.0004 | 0 |

A second paired homepage test used gzip for eligible static text assets on both builds, matching the compression observed on the existing Netlify homepage. The simulated mobile performance score improved from **92 to 95**, LCP from **3.31 s to 2.86 s**, and transfer from **4.60 MB to 0.76 MB**. The final mobile gzip sample with DevTools network throttling measured 1.76 s LCP, 0.0020 CLS and 1,041 ms TBT, a materially higher blocking time than the simulated sample. The two throttle modes produce different lab measurements. [Gzip baseline](../artifacts/master-optimization/before/home-mobile-gzip.json) · [Gzip after](../artifacts/master-optimization/after/home-mobile-gzip.json) · [DevTools throttling sample](../artifacts/master-optimization/after/home-mobile-throttled.json)

The simulated gzip homepage meets the 90 performance target and is 0.36 s above the 2.5 s LCP target. Mobile performance and LCP still miss targets on the uncompressed route audits. CLS is within target on all final samples. Field INP requires a deployed site and real visitor data. [Baseline mobile homepage](../artifacts/master-optimization/before/home-mobile.json) · [Final mobile homepage](../artifacts/master-optimization/after/home-mobile.json) · [Quality assurance](QUALITY_ASSURANCE_REPORT.md)

The production build is available in `out/`. Account configuration, live form delivery, portfolio rights and production release require the approvals in the release checklist. [Client approvals](CLIENT_APPROVAL_REQUIRED.md)
