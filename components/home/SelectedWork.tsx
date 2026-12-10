import Link from "next/link";
import { getProjectBySlug } from "@/content/projects";
import { ProjectCard } from "@/components/work/ProjectCard";
import { workCategories } from "@/content/work-categories";

export function SelectedWork() {
  const selection = ["outdoor-couple-portraits", "the-yellow-diary-live", "portraits-in-ivory", "festival-after-dark"];
  return <section className="studio-section site-shell" id="selected-work" aria-labelledby="selected-title">
    <div className="section-heading"><div><p className="studio-kicker">Selected Work</p><h2 className="studio-title" id="selected-title">The work <em>speaks.</em></h2></div><Link href="/work" className="studio-text-link">Explore All Projects</Link></div>
    <div className="selected-grid">{selection.map(slug => {
      const project = getProjectBySlug(slug);
      if (!project?.published) return null;
      const category = workCategories.find(item => project.category.some(entry => item.categories.includes(entry)));
      const cover = slug === "outdoor-couple-portraits" ? project.gallery.find(photo => photo.src.endsWith("/shared-laughter.webp")) : undefined;
      return <ProjectCard key={slug} project={project} cover={cover} categoryLabel={category?.label} sizes="(max-width: 700px) 100vw, 50vw" showDescription />;
    })}</div>
  </section>;
}

