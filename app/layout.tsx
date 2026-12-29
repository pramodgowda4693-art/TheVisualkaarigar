import { Suspense } from "react";
import type { Metadata } from "next";
import "./globals.css";
import "./journal.css";
import "./opening.css";
import "./motion.css";
import { StudioAtmosphere } from "@/components/motion/StudioAtmosphere";
import { HeroScopedNavbar } from "@/components/layout/HeroScopedNavbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/content/site";
import { StructuredData } from "@/components/seo/StructuredData";
import { absoluteUrl, organizationId, websiteId } from "@/lib/seo";
import { Analytics } from "@/components/analytics/Analytics";
import { HomePreloader } from "@/components/motion/HomePreloader";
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
        <link rel="preload" href="/fonts/anton-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/space-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        {/* Inline scripts belong in the body so hosting-added whitespace in the head
            cannot change which nodes React associates with them. */}
        <MotionPreference />
        <HomePreloader />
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
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Suspense fallback={null}><HeroScopedNavbar /></Suspense>
        <main id="main-content" tabIndex={-1}>
          <Suspense fallback={null}>{children}</Suspense>
        </main>
        <Suspense fallback={null}><FloatingBooking /></Suspense>
        <StudioAtmosphere />
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
