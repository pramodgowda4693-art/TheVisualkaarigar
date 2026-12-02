import Image from "next/image";
import Link from "next/link";
import { categories } from "@/content/categories";
import type { MediaAsset, Project } from "@/content/projects";
import { imagePosition } from "@/lib/media";

export function ProjectCard({ project, sizes, cover, categoryLabel }: { project: Project; sizes: string; compact?: boolean; cover?: MediaAsset; categoryLabel?: string }) {
  const photo = cover ?? project.coverImage;
  return <article className="project-card">
    <Link href={`/work/${project.slug}`} className="project-link">
      <div className="project-image"><Image src={photo.src} alt={photo.alt} fill sizes={sizes} style={{ objectPosition: imagePosition(photo) }} /></div>
      <div className="project-caption"><h3>{project.title}</h3><p>{categoryLabel ?? categories.find(c => c.slug === project.category[0])?.label}</p></div>
    </Link>
  </article>;
}

