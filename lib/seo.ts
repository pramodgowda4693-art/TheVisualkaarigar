import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

const defaultImage = { src: "/media/projects/outdoor-couple-portraits/couple-portrait.webp", alt: "A couple photographed outdoors by The Visual Kaarigar" };
export const absoluteUrl = (path: string) => new URL(path, siteConfig.url).href;
export const organizationId = absoluteUrl("/#organization");
export const websiteId = absoluteUrl("/#website");

export function pageMetadata({
  title, description, path, image = defaultImage, index = true, article,
}: {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string; width?: number; height?: number };
  index?: boolean;
  article?: { publishedTime: string; modifiedTime?: string; authors: string[] };
}): Metadata {
  const socialImage = { url: absoluteUrl(image.src), alt: image.alt, width: image.width, height: image.height };
  return {
    title, description, alternates: { canonical: path },
    robots: { index, follow: true },
    openGraph: {
      ...article,
      type: article ? "article" : "website",
      title, description, url: absoluteUrl(path), images: [socialImage],
      locale: "en_IN", siteName: siteConfig.name,
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}

export function breadcrumbSchema(items: readonly { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: absoluteUrl(path),
    })),
  };
}

export function webPageSchema(path: string, name: string, description: string) {
  const url = absoluteUrl(path);
  return { "@type": "WebPage", "@id": url + "#webpage", url, name, description, isPartOf: { "@id": websiteId } };
}
