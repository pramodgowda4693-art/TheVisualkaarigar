"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { categories } from "@/content/categories";
import { getProjectsByCategory } from "@/content/projects";
import { ProjectCard } from "@/components/work/ProjectCard";

const covers: Record<string, string> = {
  "the-raghu-dixit-project": "stage-1.jpg",
  "portraits-in-ivory": "flower-close-up.webp",
  "festival-after-dark": "crowd-and-city-lights.webp",
  "outdoor-couple-portraits": "shared-laughter.webp",
};
const published = getProjectsByCategory("all");
const featured = Object.keys(covers).flatMap(slug => published.filter(p => p.slug === slug));
const filters = categories.filter(({ slug }) =>
  slug === "all" || published.some(project => project.category[0] === slug));

export function SelectedWork() {
  const [filter, setFilter] = useState("all");
  const projects = filter === "all" ? featured : getProjectsByCategory(filter);
  return (
    <section className="site-shell" id="selected-work" aria-labelledby="selected-title">
      <div className="section-heading">
        <h2 id="selected-title">Selected <em>Work</em></h2>
        <label className="mobile-filter">
          <span>{filters.find(item => item.slug === filter)?.label}</span>
          <ChevronDown size={16} aria-hidden="true" />
          <select aria-label="Filter selected work" value={filter} onChange={event => setFilter(event.target.value)}>
            {filters.map(({slug, label}) => <option key={slug} value={slug}>{label}</option>)}
          </select>
        </label>
        <div className="studio-filter" role="group" aria-label="Filter selected work">
          {filters.map(({ slug, label }) => (
            <button key={slug} type="button" aria-pressed={filter === slug} onClick={() => setFilter(slug)}>{label}</button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">{projects.length} selected projects</p>
      <div className="selected-grid" key={filter}>
        {projects.map(project => (
          <ProjectCard key={project.slug} project={project}
            cover={project.gallery.find(photo => photo.src.endsWith("/" + covers[project.slug]))}
            sizes="(max-width: 1023px) 46vw, 292px" showDescription />
        ))}
      </div>
      <div className="selected-end">
        <p>The work speaks.</p>
        <Link href="/work" className="studio-text-link">Explore All Projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
