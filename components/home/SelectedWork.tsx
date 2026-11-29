import Link from "next/link";
import { getProjectBySlug } from "@/content/projects";
import { ProjectCard } from "@/components/work/ProjectCard";

export function SelectedWork() {
  const selection = ["outdoor-couple-portraits", "the-yellow-diary-live", "portraits-in-ivory", "festival-after-dark"];
  return <section className="studio-section site-shell" id="selected-work" aria-labelledby="selected-title">
    <div className="section-heading"><div><p className="studio-kicker">A few of our favourites</p><h2 className="studio-title" id="selected-title">Selected <em>stories.</em></h2></div><Link href="/work" className="studio-text-link">Explore all projects</Link></div>
    <div className="selected-grid">{selection.map(slug => { const project = getProjectBySlug(slug); return project ? <ProjectCard key={slug} project={project} sizes="(max-width: 700px) 100vw, 50vw" /> : null; })}</div>
  </section>;
}

