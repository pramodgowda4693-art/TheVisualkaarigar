import { JournalIndex, journalDescription, journalTitle } from "@/components/journal/JournalIndex";
import { articleCover, featuredArticle } from "@/content/journal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: journalTitle, description: journalDescription, path: "/blog",
  image: featuredArticle ? articleCover(featuredArticle) : undefined,
});

export default function BlogPage() {
  return <JournalIndex />;
}
