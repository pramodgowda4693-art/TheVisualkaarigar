"use client";

import { useSearchParams } from "next/navigation";
import { categories } from "@/content/categories";
import { getProjectsByCategory, type Project } from "@/content/projects";
import { studioMedia } from "@/content/visuals";
import { siteConfig } from "@/content/site";
import { ProjectCard } from "./ProjectCard";

export function PortfolioProjects({ projects, featureLead = false }: { projects: Project[]; featureLead?: boolean }) {
  const lead = featureLead ? projects.find((project) => project.slug === studioMedia.homeProject) : undefined;
  const ordered = lead ? [lead, ...projects.filter((project) => project !== lead)] : projects;
  return (
    <div className="portfolio-mosaic" data-feature-lead={featureLead} data-few={ordered.length < 3}>
      {ordered.map((project, index) => (
        <div key={project.id} className="portfolio-mosaic__tile">
          <ProjectCard
            project={project}
            sizes={featureLead && index === 0
              ? "(max-width: 700px) 90vw, (max-width: 1000px) 46vw, (max-width: 1336px) 52vw, 730px"
              : featureLead && index === 1
                ? "(max-width: 700px) 90vw, (max-width: 1000px) 46vw, (max-width: 1336px) 41vw, 520px"
                : "(max-width: 700px) 90vw, (max-width: 1000px) 46vw, (max-width: 1336px) 31vw, 420px"}
          />
        </div>
      ))}
    </div>
  );
}

export function Portfolio() {
  const searchParams = useSearchParams();
  const category = categories.find(({ slug }) => slug === searchParams.get("category"))?.slug ?? "all";
  const projects = getProjectsByCategory(category);
  const filters = categories.map(item => ({ ...item, count: getProjectsByCategory(item.slug).length }))
    .filter(item => item.count > 0 || item.slug === category);

  const filter = (slug: string) => {
    if (slug === category) return;

    const url = new URL(window.location.href);
    if (slug === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", slug);
    window.history.pushState(null, "", url);
  };

  return (
    <>
      <div className="studio-filter" role="group" aria-label="Filter projects by specialty">
        {filters.map(({ label, slug, count }) => (
          <button key={slug} type="button" aria-pressed={category === slug} onClick={() => filter(slug)}>
            {label} <span aria-hidden="true">{count}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{projects.length} {projects.length === 1 ? "project" : "projects"}</p>
      {projects.length ? <PortfolioProjects projects={projects} featureLead={category === "all"} /> : <div className="empty-gallery"><h2>A new story starts with you.</h2><p>There isn’t a published project in this category yet. Explore another collection or contact Kartik about your shoot.</p><a href={siteConfig.contact.phoneHref} className="studio-text-link">Talk to Kartik</a></div>}
    </>
  );
}
