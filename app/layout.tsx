import type { Metadata } from "next";
import "./globals.css";
import "./exhibition.css";
import "./studio-intro.css";
import "./journal.css";
import "./motion.css";
import "./brand.css";
import "./editorial.css";
import { StudioIntro, StudioIntroHead } from "@/components/layout/StudioIntro";
import { ThemeProvider } from "@/components/theme-provider";
import { HeroScopedNavbar } from "@/components/layout/HeroScopedNavbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/content/site";
import { StructuredData } from "@/components/seo/StructuredData";
import { absoluteUrl, organizationId, websiteId } from "@/lib/seo";
import { Analytics } from "@/components/analytics/Analytics";
import { StudioMotion } from "@/components/motion/StudioMotion";
import { MotionPreference } from "@/components/motion/MotionPause";
import { FloatingBooking } from "@/components/layout/FloatingBooking";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    "photography",
    "cinematography",
    "wedding photography",
    "commercial photography",
    "event photography",
    "India",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: "/media/projects/outdoor-couple-portraits/couple-portrait.webp", width: 1680, height: 1260, alt: "A couple photographed by The Visual Kaarigar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" id="top" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/playfair-display-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/playfair-display-latin-400-italic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/manrope-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/manrope-latin-700-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <MotionPreference />
        <StudioIntroHead />
        <noscript dangerouslySetInnerHTML={{ __html: `<style>
          [data-play-studio-intro], .studio-motion-pause { display: none !important; }
          @media (max-width: 819px) {
            .studio-header { position: relative; }
            .studio-header :has(> #studio-header-content) { width: 100%; height: auto; border-radius: 12px; }
            #studio-header-content { flex-wrap: wrap; padding: 8px 12px; width: 100%; }
            #studio-header-content nav { display: flex; flex-wrap: wrap; }
            #studio-header-content button { display: none; }
          }
        </style>` }} />
      </head>
      <body>
        <StudioIntro />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <HeroScopedNavbar />
          <StudioMotion />
          <StructuredData nodes={[{
            "@type": "Organization",
            "@id": organizationId,
            name: siteConfig.name,
            url: siteConfig.url,
            description: siteConfig.description,
            logo: absoluteUrl("/icon.png"),
            telephone: siteConfig.contact.phone,
            areaServed: { "@type": "City", name: "Bengaluru" },
            sameAs: [siteConfig.social.instagram],
          }, {
            "@type": "WebSite", "@id": websiteId, url: siteConfig.url, name: siteConfig.name,
            inLanguage: "en-IN", publisher: { "@id": organizationId },
          }]} />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <FloatingBooking />
          <Footer />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
