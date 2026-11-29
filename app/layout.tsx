import type { Metadata } from "next";
import "./globals.css";
import "./exhibition.css";
import "./studio-intro.css";
import { StudioIntro, StudioIntroHead } from "@/components/layout/StudioIntro";
import { ThemeProvider } from "@/components/theme-provider";
import { HeroScopedNavbar } from "@/components/layout/HeroScopedNavbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: "/" },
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
    url: siteConfig.url,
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <StudioIntroHead />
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
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: siteConfig.name, url: siteConfig.url, telephone: siteConfig.contact.phone, founder: { "@type": "Person", name: siteConfig.contact.founder }, sameAs: [siteConfig.social.instagram] }).replace(/</g, "\\u003c") }} />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
