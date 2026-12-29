"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { categories } from "@/content/categories";
import { getProjectsByCategory } from "@/content/projects";
import { ProjectGallery } from "@/components/work/ProjectGallery";
import { ProjectCard } from "@/components/work/ProjectCard";

const covers: Record<string, string> = {
  "the-raghu-dixit-project": "stage-1.jpg",
  "portraits-in-ivory": "flower-close-up.webp",
  "festival-after-dark": "crowd-and-city-lights.webp",
  "outdoor-couple-portraits": "shared-laughter.webp",
};
const published = getProjectsByCategory("all");
// One unit is a twelfth of a column. Each desktop column totals 36 units.
const selection = [
  ["the-raghu-dixit-project", "stage-1.jpg", 16],
  ["outdoor-couple-portraits", "couple-portrait.webp", 10],
  ["portraits-in-ivory", "flower-close-up.webp", 14],
  ["festival-after-dark", "orange-smoke.webp", 9],
  ["live-music-in-colour", "magenta-vocals.webp", 16],
  ["outdoor-couple-portraits", "shared-laughter.webp", 12],
  ["celebration-in-song", "singing-in-red.webp", 14],
  ["the-yellow-diary-live", "green-beams.webp", 16],
  ["open-air-live-set", "performers-facing-crowd.webp", 10],
  ["family-portraits", "family-with-baby.webp", 10],
  ["outdoor-couple-portraits", "hands-and-fabric.webp", 12],
  ["festival-after-dark", "crowd-and-city-lights.webp", 9],
  ["classical-music-on-stage", "flute-on-stage.webp", 14],
  ["portraits-in-ivory", "portrait-in-motion.webp", 13],
  ["rajesh-krishnan", "stage-1.jpg", 12],
  ["celebration-in-song", "dancing-together.webp", 11],
  ["outdoor-couple-portraits", "walking-together.webp", 10],
  ["festival-after-dark", "green-lasers.webp", 8],
] as const;
const highlights = selection.flatMap(([slug, file, rows]) => {
  const project = published.find(item => item.slug === slug);
  if (!project) return [];
  const photo = [project.coverImage, ...project.gallery].find(item => item.src.endsWith("/" + file));
  return photo ? [{ ...photo, feature: { slug, title: project.title, rows } }] : [];
});
const filters = categories.filter(({ slug }) =>
  slug === "all" || published.some(project => project.category[0] === slug));

export function SelectedWork() {
  const [filter, setFilter] = useState("all");
  const projects = getProjectsByCategory(filter);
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
      <p role="status" className="sr-only">{filter === "all" ? `${highlights.length} selected photos` : `${projects.length} selected projects`}</p>
      {filter === "all" ? (
        <ProjectGallery photos={highlights} initialCount={highlights.length} embedded />
      ) : (
        <div className="selected-grid" key={filter}>
          {projects.map(project => (
            <ProjectCard key={project.slug} project={project}
              cover={project.gallery.find(photo => photo.src.endsWith("/" + covers[project.slug]))}
              sizes="(max-width: 1023px) 46vw, 292px" showDescription />
          ))}
        </div>
      )}
      <div className="selected-end">
        <p>The work speaks.</p>
        <Link href="/work" className="studio-text-link">Explore All Projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
