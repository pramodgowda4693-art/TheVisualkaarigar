# Route and component inventory

## Routes

| Entry point | Static generation | Main components |
| --- | --- | --- |
| `/` | One homepage | StudioHeroStory, ClientBrands, StudioIntroduction, SelectedWork, ServiceExplorer, StudioManifesto, ImageStreamHero, StudioExperience, GalleryPreview, BehindTheLens, StudioTeam, StudioExperienceNotes, ProcessSteps, ClientVoices, QuotePreview, FAQPreview, JournalPreview and the closing enquiry, in that order |
| `/about` | One studio page | PageMasthead, studio content and FAQPreview |
| `/work`, `/work/[slug]` | Work overview, five work categories and 13 portfolio stories | Portfolio, WorkCategoryPage, ProjectCard, ProjectGallery and optional JournalLinks |
| `/gallery`, `/gallery/[category]` | All photographs and 13 category routes | GalleryCollection and ProjectGallery |
| `/services`, `/services/[slug]` | Service directory and 13 service routes | PageMasthead, service sections, ProcessSteps, native FAQ disclosure and JournalLinks |
| `/book`, `/contact`, `/pricing`, `/thank-you` | Enquiry, direct contact, pricing and continuation | PageMasthead, ContactForm, BookingEnquiry and native links |
| `/privacy`, `/terms` | Legal pages | Editorial legal copy and contact links |
| `/blog`, `/blog/page/2`, `/blog/[slug]` | Journal, archive pagination and six article pages | JournalIndex, JournalFilter, JournalCard, ArticleProgress and article contents |
| `/404`, unknown URL | Error document | PageMasthead with studio and work links |
| `/robots.txt`, `/sitemap.xml`, `/icon.png` | Generated static assets | Robots, sitemap and brand asset |
| `/enquiry-form.html` | Static Netlify form definition | Hosting integration |

## Shared and retained components

- Root layout mounts the StudioIntro, ThemeProvider, StudioBrand and HeroScopedNavbar, MobileMenu, theme toggle, footer and offscreen-aware FooterFilm. Analytics mounts only with a valid measurement ID.
- ResponsivePhoto provides AVIF and WebP source sets for local images and keeps existing image URLs as fallbacks. StructuredData serializes JSON-LD in static HTML.
- ProjectGallery also powers the homepage’s curated contact sheet. The CSS retains the original gallery masonry, fixed overlay and image composition.
- The component tree also contains retained alternate HeroSection, ScrollStory, PortfolioRail and Showreel modules. Showreel needs a configured video before it renders.
- The definitive list of exported paths is in the paired browser matrices under `artifacts/master-optimization`.
