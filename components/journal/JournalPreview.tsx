import Link from "next/link";
import { articleSummary, publishedArticles } from "@/content/journal";
import { JournalCard } from "./JournalCards";

export function JournalPreview() {
  const articles = publishedArticles().slice(0, 3).map(articleSummary);
  return (
    <section className="studio-section site-shell journal-preview" aria-labelledby="journal-preview-title">
      <div className="section-heading">
        <div><p className="studio-kicker">Behind the frame</p><h2 className="studio-title" id="journal-preview-title">The <em>Journal.</em></h2></div>
        <Link className="studio-text-link" href="/blog">View all articles</Link>
      </div>
      <div className="journal-grid">{articles.map(article => <JournalCard key={article.slug} article={article} />)}</div>
    </section>
  );
}
