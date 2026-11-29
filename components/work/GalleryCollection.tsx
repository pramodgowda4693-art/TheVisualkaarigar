import Link from "next/link";
import { categories } from "@/content/categories";
import { getGalleryPhotos } from "@/content/gallery";
import { ProjectGallery } from "./ProjectGallery";
import { siteConfig } from "@/content/site";
export function GalleryCollection({ category="all" }:{category?:string}) {
  const photos=getGalleryPhotos(category);
  return <><div className="site-shell"><nav className="studio-filter" aria-label="Photography categories">{categories.map(c=><Link key={c.slug} href={c.slug==="all"?"/gallery":`/gallery/${c.slug}`} aria-current={category===c.slug?"page":undefined}>{c.label}<span>{getGalleryPhotos(c.slug).length}</span></Link>)}</nav><p className="gallery-count">{photos.length} photographs · Open a frame to explore</p></div>
    {photos.length?<ProjectGallery key={category} photos={photos}/>:<div className="empty-gallery site-shell"><h2>A new story starts with you.</h2><p>There isn’t a published collection in this category yet. Talk to Kartik about your shoot or explore more of our work.</p><div className="studio-actions"><a className="studio-button studio-button--gold" href={siteConfig.contact.phoneHref}>Discuss your shoot</a><Link className="studio-text-link" href="/gallery">See all photographs</Link></div></div>}</>;
}

