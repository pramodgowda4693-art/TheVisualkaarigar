import Link from "next/link";
import { notFound } from "next/navigation";
import { articleCover, articleDate, articleSummary, journalPath, publishedArticles, relatedArticles } from "@/content/journal";
import { siteConfig } from "@/content/site";
import { getProjectBySlug, isProjectIndexable } from "@/content/projects";
import { services } from "@/content/services";
import { StructuredData } from "@/components/seo/StructuredData";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import { ArticleProgress } from "@/components/journal/ArticleProgress";
import { JournalCard } from "@/components/journal/JournalCards";
import { absoluteUrl, breadcrumbSchema, organizationId, pageMetadata, webPageSchema } from "@/lib/seo";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
const findArticle = (slug: string) => publishedArticles().find(article => article.slug === slug);
const sectionId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");

export function generateStaticParams() {
  return publishedArticles().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const article = findArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({
    title: article.seoTitle ?? article.title,
    description: article.metaDescription ?? article.description,
    path: article.canonical ?? journalPath(article),
    image: articleCover(article),
    article: { publishedTime: article.published, modifiedTime: article.updated, authors: [siteConfig.url + "/about"] },
  });
}

export default async function ArticlePage({ params }: Props) {
  const article = findArticle((await params).slug);
  if (!article) notFound();
  const route = journalPath(article);
  const canonical = absoluteUrl(article.canonical ?? route);
  const cover = articleCover(article);
  const service = services.find(item => item.slug === article.service);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Journal", path: "/blog" }, { name: article.title, path: route }];
  const related = relatedArticles(article);
  const project = getProjectBySlug(article.portfolio.replace(/^\/work\//, ""));
  const projectPhoto = project && isProjectIndexable(project) ? project.coverImage : undefined;
  const encoded = encodeURIComponent(canonical);

  return (
    <>
      <StructuredData nodes={[
        webPageSchema(route, article.title, article.description),
        breadcrumbSchema(crumbs),
        {
          "@type": "BlogPosting", "@id": canonical + "#article", url: canonical,
          mainEntityOfPage: { "@id": absoluteUrl(route) + "#webpage" },
          isPartOf: { "@id": absoluteUrl("/blog#journal") },
          headline: article.title, description: article.description, articleSection: article.category,
          datePublished: article.published, dateModified: article.updated,
          author: { "@type": "Organization", name: article.author, url: absoluteUrl("/about") },
          publisher: { "@id": organizationId },
          image: { "@type": "ImageObject", contentUrl: absoluteUrl(cover.src), width: cover.width, height: cover.height, caption: cover.caption },
        },
      ]} />
      <ArticleProgress />
      <article id="journal-article">
        <header className="editorial-masthead site-shell journal-article-heading" data-site-hero>
          <nav className="journal-crumbs" aria-label="Breadcrumb">
            {crumbs.slice(0, -1).map(crumb => <Link key={crumb.path} href={crumb.path}>{crumb.name}</Link>)}
            <span aria-current="page">{article.title}</span>
          </nav>
          <p className="studio-kicker">{article.category}</p>
          <h1 className="studio-title">{article.title}</h1>
          <p className="masthead-description">{article.description}</p>
          <p className="journal-meta"><Link href="/about">{article.author}</Link> · <time dateTime={article.published}>{articleDate(article.published)}</time> · {articleSummary(article).minutes} min read</p>
          {article.updated && article.updated !== article.published && <p className="journal-meta">Updated <time dateTime={article.updated}>{articleDate(article.updated)}</time></p>}
        </header>
        <figure className="site-shell journal-cover">
          <ResponsivePhoto src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="(max-width: 1600px) 90vw, 1260px" priority />
          <figcaption>{cover.credit ? <a className="underline" href={cover.credit}>{cover.caption}</a> : cover.caption}</figcaption>
        </figure>
        <div className="site-shell journal-article-layout">
          {article.sections.length >= 4 && <nav className="journal-toc" aria-label="In this article">
            <p className="studio-kicker">In this article</p>
            <ol>{article.sections.map(section => <li key={section.title}><a href={`#${sectionId(section.title)}`}>{section.title}</a></li>)}</ol>
          </nav>}
          <div className="journal-prose">
            <p className="journal-introduction">{article.introduction}</p>
            {article.sections.map(section => <section key={section.title} aria-labelledby={sectionId(section.title)}>
              <h2 id={sectionId(section.title)}>{section.title}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </section>)}
            {projectPhoto && <figure className="journal-project-photo">
              <ResponsivePhoto src={projectPhoto.src} alt={projectPhoto.alt} width={projectPhoto.width} height={projectPhoto.height} sizes="(max-width: 750px) 90vw, 620px" />
              <figcaption><Link className="studio-text-link" href={article.portfolio}>{project?.title}</Link></figcaption>
            </figure>}
            <div className="journal-article-cta">
              <h2>Planning your shoot?</h2>
              <p>{service && <>Explore our <Link href={`/services/${service.slug}`}>{service.title.toLowerCase()} service</Link>, browse <Link href={article.portfolio}>related photography</Link> or share your plans with TVK.</>}</p>
              <div className="studio-actions">
                <Link className="studio-button studio-button--gold" href={service ? `/book?service=${service.slug}` : "/book"}>Plan a shoot</Link>
                <a className="studio-text-link" href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encoded}`}>Email this article</a>
                <a className="studio-text-link" href={`https://wa.me/?text=${encoded}`} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </article>
      <section className="studio-section site-shell" aria-labelledby="related-articles">
        <div className="section-heading"><h2 className="studio-title" id="related-articles">Keep <em>reading.</em></h2><Link className="studio-text-link" href="/blog">All articles</Link></div>
        <div className="journal-grid">{related.map(item => <JournalCard key={item.slug} article={articleSummary(item)} />)}</div>
      </section>
    </>
  );
}
