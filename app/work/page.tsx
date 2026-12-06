import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { Portfolio, PortfolioProjects } from "@/components/work/Portfolio";
import { getProjectsByCategory } from "@/content/projects";
import { featuredWorkCategories } from "@/content/work-categories";
export const metadata: Metadata = { title: "Our Work", description: "Real moments, thoughtful photographs. Explore TVK's project stories.", alternates: { canonical: "/work" } };
export default function WorkPage() {
  return <><PageMasthead eyebrow="The portfolio" title={<>Every frame.<br /><em>A different story.</em></>} description="Explore curated projects from The Visual Kaarigar, from quiet portraits to live performances." photo={{src:"/media/projects/outdoor-couple-portraits/walking-together.webp",alt:"A couple walking together outdoors"}}>
    <nav className="work-category-links" aria-label="Work categories">
      {featuredWorkCategories.map(category => <Link className="studio-button studio-button--outline" key={category.slug} href={`/work/${category.slug}`}>{category.workLabel ?? category.label}</Link>)}
    </nav>
    <Link className="studio-text-link" href="/gallery">Browse individual photographs</Link>
  </PageMasthead>
    <section className="studio-section site-shell portfolio-section" id="portfolio" aria-label="Portfolio"><Suspense fallback={<PortfolioProjects projects={getProjectsByCategory("all")} />}><Portfolio /></Suspense></section></>;
}

