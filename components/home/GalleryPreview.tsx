import Link from "next/link";
import { getProjectBySlug } from "@/content/projects";
import { ProjectGallery } from "@/components/work/ProjectGallery";

const scenes = [
  ["outdoor-couple-portraits", 0, 4],
  ["family-portraits", 0, 1],
  ["rajesh-krishnan", 0, 2],
  ["the-raghu-dixit-project", 0, 2],
  ["the-yellow-diary-live", 0],
  ["portraits-in-ivory", 0, 2],
  ["festival-after-dark", 3],
] as const;

export function GalleryPreview() {
  const photos = scenes.flatMap(([slug, ...positions]) => {
    const project = getProjectBySlug(slug);
    if (!project?.published) return [];
    const gallery = [project.coverImage, ...project.gallery];
    return positions.flatMap(position => gallery[position] ? [gallery[position]] : []);
  });

  return (
    <section className="studio-section gallery-preview" aria-labelledby="home-gallery-title">
      <div className="section-heading site-shell">
        <h2 className="studio-title" id="home-gallery-title">The <em>contact sheet.</em></h2>
        <Link className="studio-text-link" href="/gallery">Explore the full gallery</Link>
      </div>
      <ProjectGallery photos={photos} initialCount={9} embedded />
    </section>
  );
}
