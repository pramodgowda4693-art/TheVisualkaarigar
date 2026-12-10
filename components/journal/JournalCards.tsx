import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ArticleSummary } from "@/content/journal";
import { journalPath } from "@/content/journal-shared";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";

export function JournalCard({ article, featured = false }: { article: ArticleSummary; featured?: boolean }) {
  return (
    <article className={featured ? "journal-card journal-card--featured" : "journal-card"}>
      <Link href={journalPath(article)} className="journal-card__link">
        <div className="journal-card__photo">
          <ResponsivePhoto src={article.cover.src} alt={article.cover.alt} width={article.cover.width} height={article.cover.height} sizes={featured ? "(max-width: 720px) 90vw, 52vw" : "(max-width: 620px) 90vw, (max-width: 1000px) 45vw, 30vw"} priority={featured} />
        </div>
        <div className="journal-card__copy">
          <p className="journal-meta">{article.category} · {article.minutes} min read</p>
          <h3>{article.title} <ArrowUpRight size={20} aria-hidden="true" /></h3>
          <p>{article.description}</p>
        </div>
      </Link>
    </article>
  );
}

export function JournalLinks({ articles }: { articles: { slug: string; title: string }[] }) {
  if (!articles.length) return null;
  return (
    <section className="journal-links site-shell" aria-labelledby="journal-links-title">
      <div className="section-heading">
        <h2 className="studio-title" id="journal-links-title">From <em>the Journal.</em></h2>
        <Link className="studio-text-link" href="/blog">The Journal archive</Link>
      </div>
      <ul>{articles.map(article => <li key={article.slug}><Link className="studio-text-link" href={journalPath(article)}>{article.title}</Link></li>)}</ul>
    </section>
  );
}
