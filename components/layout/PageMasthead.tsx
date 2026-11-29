import type { ReactNode } from "react";
import Image from "next/image";
export function PageMasthead({ eyebrow, title, description, photo, children }: { eyebrow: string; title: ReactNode; description: string; photo?: { src: string; alt: string }; children?: ReactNode; credit?: string }) {
  const realPhoto = photo && photo.src.startsWith("/media/projects/");
  return <section className={`editorial-masthead site-shell ${realPhoto ? "editorial-masthead--photo" : ""}`} data-site-hero aria-labelledby="page-title">
    <div><p className="studio-kicker">{eyebrow}</p><h1 className="studio-title" id="page-title">{title}</h1><p className="masthead-description">{description}</p>{children && <div className="studio-actions">{children}</div>}</div>
    {realPhoto && <div className="masthead-photo"><Image src={photo.src} alt={photo.alt} fill priority sizes="(max-width: 700px) 100vw, 42vw" /></div>}
  </section>;
}

