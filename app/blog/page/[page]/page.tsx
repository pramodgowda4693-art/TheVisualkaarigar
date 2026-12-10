import { notFound } from "next/navigation";
import { JournalIndex } from "@/components/journal/JournalIndex";
import { journalArchivePath, journalPageCount } from "@/content/journal";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
type Props = { params: Promise<{ page: string }> };

export function generateStaticParams() {
  return Array.from({ length: Math.max(journalPageCount - 1, 0) }, (_, index) => ({ page: String(index + 2) }));
}

export async function generateMetadata({ params }: Props) {
  const { page } = await params;
  return pageMetadata({ title: `The Journal · Page ${page}`, description: `Browse page ${page} of the photography and film articles from The Visual Kaarigar.`, path: journalArchivePath(Number(page)) });
}

export default async function BlogArchive({ params }: Props) {
  const page = Number((await params).page);
  if (!Number.isInteger(page) || page < 2 || page > journalPageCount) notFound();
  return <JournalIndex page={page} />;
}
