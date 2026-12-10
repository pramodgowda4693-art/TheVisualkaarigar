import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import Link from "next/link";
import { categories } from "@/content/categories";
import type { MediaAsset, Project } from "@/content/projects";
import { imagePosition } from "@/lib/media";
import { ArrowUpRight } from "lucide-react";

export function ProjectCard({ project, sizes, cover, categoryLabel, showDescription = false }: { project: Project; sizes: string; cover?: MediaAsset; categoryLabel?: string; showDescription?: boolean }) {
  const photo = cover ?? project.coverImage;
  return <article className="project-card">
    <Link href={`/work/${project.slug}`} className="project-link">
      <div className="project-image"><ResponsivePhoto src={photo.src} alt={photo.alt} fill sizes={sizes} style={{ objectPosition: imagePosition(photo) }} /></div>
      <div className="project-caption"><h3>{project.title}</h3><p>{categoryLabel ?? categories.find(c => c.slug === project.category[0])?.label}</p></div>
      {showDescription && <p className="project-preview-description">{project.description}<ArrowUpRight size={19} aria-hidden="true" /></p>}
    </Link>
  </article>;
}

