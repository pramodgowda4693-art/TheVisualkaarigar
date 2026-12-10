import type { MetadataRoute } from "next";
import { categories } from "@/content/categories";
import { getGalleryPhotos } from "@/content/gallery";
import { journalArchivePath, journalPageCount, journalPath, publishedArticles } from "@/content/journal";
import { isProjectIndexable, projects } from "@/content/projects";
import { services } from "@/content/services";
import { workCategories } from "@/content/work-categories";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/work", "/gallery", "/services", "/about", "/contact", "/book", "/pricing", "/privacy", "/terms", "/blog",
    ...Array.from({ length: Math.max(journalPageCount - 1, 0) }, (_, index) => journalArchivePath(index + 2)),
    ...workCategories.map(category => `/work/${category.slug}`),
    ...services.map(service => `/services/${service.slug}`),
  ];
  return [
    ...routes.map(route => ({ url: absoluteUrl(route) })),
    ...projects.filter(isProjectIndexable).map(project => ({
      url: absoluteUrl(`/work/${project.slug}`),
      images: [...new Set([project.coverImage.src, ...project.gallery.map(photo => photo.src)])].map(absoluteUrl),
    })),
    ...categories.filter(category => category.slug !== "all").flatMap(category => {
      const photos = getGalleryPhotos(category.slug);
      return photos.length ? [{
        url: absoluteUrl(`/gallery/${category.slug}`),
        images: photos.filter(photo => photo.rightsApproved).map(photo => absoluteUrl(photo.src)),
      }] : [];
    }),
    ...publishedArticles().filter(article => !article.canonical || absoluteUrl(article.canonical) === absoluteUrl(journalPath(article)))
      .map(article => ({ url: absoluteUrl(journalPath(article)), lastModified: article.updated ?? article.published })),
  ];
}
