import entries from "./journal-articles.json";
import type { JournalCategory } from "./journal-shared";
export { journalPath } from "./journal-shared";
export type JournalCover = { src: string; alt: string; caption: string; width: number; height: number; credit?: string };
export type JournalArticle = {
  slug: string;
  title: string;
  description: string;
  author: string;
  category: JournalCategory;
  tags: string[];
  cover: keyof typeof covers;
  published: string;
  updated?: string;
  status: "draft" | "published";
  featured?: boolean;
  seoTitle?: string;
  metaDescription?: string;
  canonical?: string;
  service: string;
  portfolio: string;
  introduction: string;
  sections: { title: string; paragraphs: string[] }[];
};

const covers = {
  lens: { src: "/media/studio/cinema-lens.jpg", alt: "A cinema camera with golden light reflected in its lens", caption: "Illustration from the TVK website image library.", width: 1913, height: 822 },
  camera: { src: "/media/studio/behind-the-camera.jpg", alt: "A camera operator adjusting a cinema camera beside a studio light", caption: "Illustration from the TVK website image library.", width: 1448, height: 1086 },
  motion: { src: "/media/studio/in-motion.jpg", alt: "A dancer in a red dress moving through a room lit by a tall window", caption: "Illustration from the TVK website image library.", width: 1914, height: 822 },
  hospitality: { src: "/media/preview/hospitality-cover.webp", alt: "A vegetable dish with herbs and seeds on a dark plate", caption: "Illustrative photo by Alice Pasqual on Unsplash.", width: 1440, height: 1080, credit: "https://unsplash.com/photos/vegetable-dish-on-black-plate-gDrv3jaD9-c" },
  sports: { src: "/media/preview/sports-cover.webp", alt: "A group of runners in motion on a city street, photographed in black and white", caption: "Illustrative photo by Kto.to. Radek on Unsplash.", width: 1440, height: 1080, credit: "https://unsplash.com/photos/people-running-on-city-street-vU0qYqe65jY" },
} satisfies Record<string, JournalCover>;

const articles = (entries as JournalArticle[]).filter(article => article.status === "published")
  .sort((a, b) => b.published.localeCompare(a.published));
export const featuredArticle = articles.find(article => article.featured) ?? articles[0];
export const journalPageSize = 5;
export const journalPageCount = Math.max(1, Math.ceil(articles.length / journalPageSize));
export const journalArchivePath = (page: number) => page === 1 ? "/blog" : `/blog/page/${page}`;

export function articleCover(article: JournalArticle): JournalCover {
  return covers[article.cover];
}

export function articleSummary(article: JournalArticle) {
  const { slug, title, description, category, tags } = article;
  const copy = [article.introduction, ...article.sections.flatMap(section => [section.title, ...section.paragraphs])];
  const minutes = Math.max(1, Math.ceil(copy.join(" ").split(/\s+/).length / 220));
  return { slug, title, description, category, tags, minutes, cover: articleCover(article) };
}

export type ArticleSummary = ReturnType<typeof articleSummary>;

export function publishedArticles() {
  return articles;
}

export function articlesFor(service: string, project?: string) {
  return articles.filter(article => article.service === service || (project && article.portfolio === `/work/${project}`));
}

export function relatedArticles(article: JournalArticle) {
  const other = articles.filter(item => item.slug !== article.slug);
  const related = other.filter(item => item.service === article.service || item.category === article.category);
  return [...new Set([...related, ...other])].slice(0, 3);
}

export function articleDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
