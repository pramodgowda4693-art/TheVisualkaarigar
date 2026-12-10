import Link from "next/link";
import { categories } from "@/content/categories";
import { getGalleryPhotos } from "@/content/gallery";
import { ProjectGallery } from "./ProjectGallery";
import { siteConfig } from "@/content/site";
export function GalleryCollection({ category="all" }:{category?:string}) {
  const photos=getGalleryPhotos(category);
  const counts = categories.map(item => ({ ...item, count: item.slug === category ? photos.length : getGalleryPhotos(item.slug).length }));
  const filters = counts.filter(item => item.count > 0 || item.slug === category);
  const emptyCategories = counts.filter(item => item.slug !== category && item.count === 0);
  return <><div className="site-shell"><nav className="studio-filter" aria-label="Photography categories">{filters.map(c=><Link key={c.slug} href={c.slug==="all"?"/gallery":`/gallery/${c.slug}`} aria-current={category===c.slug?"page":undefined}>{c.label}<span>{c.count}</span></Link>)}</nav>
    {emptyCategories.length > 0 && <details className="gallery-more-categories"><summary>More categories</summary><nav className="studio-filter" aria-label="Categories without published photographs">{emptyCategories.map(item => <Link key={item.slug} href={`/gallery/${item.slug}`} prefetch={false}>{item.label}</Link>)}</nav></details>}
    <p className="gallery-count">{photos.length ? `${photos.length} photographs · Open a frame to explore` : "No photographs in this collection yet"}</p></div>
    {photos.length?<ProjectGallery key={category} photos={photos}/>:<div className="empty-gallery site-shell"><h2>A new story starts with you.</h2><p>There isn’t a published collection in this category yet. Talk to Kartik about your shoot or explore more of our work.</p><div className="studio-actions"><a className="studio-button studio-button--gold" href={siteConfig.contact.phoneHref}>Discuss your shoot</a><Link className="studio-text-link" href="/gallery">See all photographs</Link></div></div>}</>;
}

