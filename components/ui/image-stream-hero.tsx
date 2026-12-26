import Link from "next/link";
import { Marquee } from "@/components/motion/Marquee";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import { getProjectBySlug } from "@/content/projects";

export type StreamImage = { src: string; alt?: string };

export function ImageStreamHero({ images, label = "Photo stream" }: { images: readonly StreamImage[]; label?: string }) {
  const frames = images.map(image => {
    const [slug, file] = image.src.split("/").pop()!.split("--");
    const project = getProjectBySlug(slug);
    const photo = project && [project.coverImage, ...project.gallery].find(item => item.src.endsWith("/" + file));
    const ratio = photo && (photo.width ?? 0) > (photo.height ?? 0) ? "wide" :
      /close-up|garland-portrait|family-with-baby/.test(file) ? "detail" : "portrait";
    return { ...image, project: project?.published ? project : undefined, photo, ratio };
  });

  function render(duplicate: boolean) {
    return frames.map(({ src, alt, project, photo, ratio }) => {
      const frame = <ResponsivePhoto src={src} alt={duplicate ? "" : alt ?? photo?.alt ?? ""} fill
        sizes={ratio === "wide" ? "(max-width: 700px) 210px, 300px" : "(max-width: 700px) 140px, 200px"} />;
      return (
        <li key={src} className="studio-marquee-photo" data-ratio={ratio}>
          {project ? (
            <Link href={`/work/${project.slug}`} tabIndex={duplicate ? -1 : undefined} prefetch={false}>
              {frame}
              <span>{project.title}</span>
            </Link>
          ) : frame}
        </li>
      );
    });
  }
  return <Marquee label={label} variant="photos" primary={render(false)} repeat={render(true)} />;
}
