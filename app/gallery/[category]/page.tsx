import { notFound } from "next/navigation";
import { categories } from "@/content/categories";
import { getGalleryPhotos } from "@/content/gallery";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { GalleryCollection } from "@/components/work/GalleryCollection";
import { StructuredData } from "@/components/seo/StructuredData";
import { breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";

export const dynamicParams = false;
type Props = { params: Promise<{ category: string }> };
const findCategory = (slug: string) => categories.find(category => category.slug === slug && category.slug !== "all");

export function generateStaticParams() {
  return categories.filter(category => category.slug !== "all").map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props) {
  const category = findCategory((await params).category);
  if (!category) return {};
  const photos = getGalleryPhotos(category.slug);
  return pageMetadata({
    title: `${category.label} Gallery`, description: category.description, path: `/gallery/${category.slug}`,
    image: photos[0], index: photos.length > 0,
  });
}

export default async function GalleryCategory({ params }: Props) {
  const category = findCategory((await params).category);
  if (!category) notFound();
  const path = `/gallery/${category.slug}`;
  return (
    <>
      <StructuredData nodes={[
        webPageSchema(path, category.label, category.description),
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }, { name: category.label, path }]),
      ]} />
      <PageMasthead eyebrow="Through our lens" title={<>{category.label}<em>.</em></>} description={category.description} />
      <GalleryCollection category={category.slug} />
    </>
  );
}
