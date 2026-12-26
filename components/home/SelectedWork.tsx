import Link from "next/link";
import { getProjectBySlug } from "@/content/projects";
import { ProjectCard } from "@/components/work/ProjectCard";
import { workCategories } from "@/content/work-categories";
import { KineticText } from "@/components/motion/KineticText";

export function SelectedWork() {
  const selection = ["outdoor-couple-portraits", "the-yellow-diary-live", "portraits-in-ivory", "festival-after-dark"];
  const coverFiles: Partial<Record<string, string>> = {
    "outdoor-couple-portraits": "walking-together.webp",
    "festival-after-dark": "pyrotechnics-and-crowd.webp",
  };
  return <section className="studio-section site-shell" id="selected-work" aria-labelledby="selected-title">
    <div className="section-heading"><div><p className="studio-kicker">Selected Work</p><h2 className="studio-title" id="selected-title" aria-label="The work speaks."><KineticText text="The work" /> <em><KineticText text="speaks." offset={2} /></em></h2></div><Link href="/work" className="studio-text-link">Explore All Projects</Link></div>
    <div data-reference-stack><div data-reference-stack-pin><div data-reference-stack-stage><div className="selected-grid">{selection.map(slug => {
      const project = getProjectBySlug(slug);
      if (!project?.published) return null;
      const category = workCategories.find(item => project.category.some(entry => item.categories.includes(entry)));
      const coverFile = coverFiles[slug];
      const cover = coverFile ? project.gallery.find(photo => photo.src.endsWith(`/${coverFile}`)) : undefined;
      return <ProjectCard key={slug} project={project} cover={cover} categoryLabel={category?.label} sizes="(max-width: 760px) 92vw, (max-width: 1000px) 46vw, 450px" showDescription />;
    })}</div></div></div></div>
  </section>;
}
