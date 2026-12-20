import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import Link from "next/link";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { Portfolio, PortfolioProjects } from "@/components/work/Portfolio";
import { getProjectBySlug, getProjectsByCategory } from "@/content/projects";
import { featuredWorkCategories } from "@/content/work-categories";
export const metadata = pageMetadata({"title":"Our Work","description":"Explore TVK’s photography projects, including portraits, celebrations, concerts and full visual stories.","path":"/work"});
export default function WorkPage() {
  const photo = getProjectBySlug("portraits-in-ivory")?.gallery.find(frame => frame.src.endsWith("/portrait-in-motion.webp"));
  return <><PageMasthead eyebrow="The portfolio" title={<>Every frame.<br /><em>A different story.</em></>} description="Explore curated projects from The Visual Kaarigar, from quiet portraits to live performances." photo={photo}>
    <nav className="work-category-links" aria-label="Work categories">
      {featuredWorkCategories.map(category => <Link className="studio-button studio-button--outline" key={category.slug} href={`/work/${category.slug}`}>{category.workLabel ?? category.label}</Link>)}
    </nav>
    <Link className="studio-text-link" href="/gallery">Browse individual photographs</Link>
  </PageMasthead>
    <section className="studio-section site-shell portfolio-section" id="portfolio" aria-label="Portfolio"><Suspense fallback={<PortfolioProjects projects={getProjectsByCategory("all")} featureLead />}><Portfolio /></Suspense></section></>;
}

