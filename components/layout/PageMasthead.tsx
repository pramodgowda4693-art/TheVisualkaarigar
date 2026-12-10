import type { ReactNode } from "react";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
export function PageMasthead({ eyebrow, title, description, photo, children }: { eyebrow: string; title: ReactNode; description: string; photo?: { src: string; alt: string; stockCredit?: { name: string; href: string } }; children?: ReactNode }) {
  const displayPhoto = photo && (photo.src.startsWith("/media/projects/") || photo.stockCredit) ? photo : undefined;
  return <section className={`editorial-masthead site-shell ${displayPhoto ? "editorial-masthead--photo" : ""}`} data-site-hero aria-labelledby="page-title">
    <div><p className="studio-kicker">{eyebrow}</p><h1 className="studio-title" id="page-title">{title}</h1><p className="masthead-description">{description}</p>{children && <div className="studio-actions">{children}</div>}</div>
    {displayPhoto && <figure>
      <div className="masthead-photo"><ResponsivePhoto src={displayPhoto.src} alt={displayPhoto.alt} fill priority sizes="(max-width: 700px) 100vw, 42vw" /></div>
      {displayPhoto.stockCredit && <figcaption className="masthead-photo-credit">Illustrative photo by <a href={displayPhoto.stockCredit.href}>{displayPhoto.stockCredit.name} on Unsplash</a></figcaption>}
    </figure>}
  </section>;
}

