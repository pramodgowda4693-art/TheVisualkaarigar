import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { Portfolio, PortfolioProjects } from "@/components/work/Portfolio";
import { getProjectsByCategory } from "@/content/projects";
export const metadata: Metadata = { title: "Our Work", description: "Real moments, thoughtful photographs. Explore TVK's project stories.", alternates: { canonical: "/work" } };
export default function WorkPage() {
  return <><PageMasthead eyebrow="The portfolio" title={<>Every frame.<br /><em>A different story.</em></>} description="Live performances, quiet portraits and the moments people come together. A selection of our work, seen through our lens." photo={{src:"/media/projects/outdoor-couple-portraits/walking-together.webp",alt:"A couple walking together outdoors"}}><Link className="studio-text-link" href="/gallery">Explore individual photographs</Link></PageMasthead>
    <section className="studio-section site-shell portfolio-section" id="portfolio" aria-label="Portfolio"><Suspense fallback={<PortfolioProjects projects={getProjectsByCategory("all")} />}><Portfolio /></Suspense></section></>;
}

