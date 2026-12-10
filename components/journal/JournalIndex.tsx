import Link from "next/link";
import { articleSummary, featuredArticle, journalArchivePath, journalPageCount, journalPageSize, publishedArticles } from "@/content/journal";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { StructuredData } from "@/components/seo/StructuredData";
import { absoluteUrl, organizationId, webPageSchema } from "@/lib/seo";
import { JournalCard } from "./JournalCards";
import { JournalFilter } from "./JournalFilter";

export const journalTitle = "The Journal | Photography & Film Guides";
export const journalDescription = "Behind the frame. Beyond the photograph. Photography and film guides for weddings, restaurants, brands, live events and sports.";

export function JournalIndex({ page = 1 }: { page?: number }) {
  const articles = publishedArticles().map(articleSummary);
  const route = journalArchivePath(page);
  return (
    <>
      <StructuredData nodes={[
        webPageSchema(route, page === 1 ? journalTitle : `The Journal, page ${page}`, journalDescription),
        ...(page === 1 ? [{ "@type": "Blog", "@id": absoluteUrl("/blog#journal"), name: "The Journal", url: absoluteUrl("/blog"), description: journalDescription, publisher: { "@id": organizationId } }] : []),
      ]} />
      <PageMasthead eyebrow="The Visual Kaarigar" title={page === 1 ? <>The <em>Journal.</em></> : <>The Journal <em>· {page}</em></>} description={page === 1 ? "Behind the frame. Beyond the photograph." : "More photography and film guides from The Visual Kaarigar."} />
      {page === 1 && featuredArticle && <section className="site-shell journal-feature" aria-labelledby="journal-feature-title">
        <h2 className="studio-kicker" id="journal-feature-title">Featured article</h2>
        <JournalCard article={articleSummary(featuredArticle)} featured />
      </section>}
      <section className="studio-section site-shell journal-archive" aria-labelledby="journal-archive-title">
        <h2 className="studio-title" id="journal-archive-title">{page === 1 ? "Latest articles" : "More articles"}</h2>
        <JournalFilter articles={articles} offset={(page - 1) * journalPageSize} limit={journalPageSize} />
        {journalPageCount > 1 && <nav className="journal-pagination" aria-label="Journal pages">
          {Array.from({ length: journalPageCount }, (_, index) => index + 1).map(number => <Link key={number} className="studio-text-link" href={journalArchivePath(number)} aria-label={`Page ${number}`} aria-current={page === number ? "page" : undefined}>{number}</Link>)}
        </nav>}
      </section>
    </>
  );
}
