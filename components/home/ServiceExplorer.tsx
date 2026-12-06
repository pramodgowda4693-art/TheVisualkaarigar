import Image from "next/image";
import Link from "next/link";
import { featuredWorkCategories } from "@/content/work-categories";

export function ServiceExplorer() {
  return (
    <section className="studio-section site-shell" id="home-services" tabIndex={-1} aria-labelledby="home-services-title">
      <div className="section-heading">
        <div>
          <p className="studio-kicker">What we capture</p>
          <h2 className="studio-title" id="home-services-title">Four creative worlds.<br /><em>One thoughtful approach.</em></h2>
        </div>
        <Link className="studio-text-link" href="/services">View all services</Link>
      </div>
      <div className="work-category-grid">
        {featuredWorkCategories.map(({ slug, label, summary, photo }) => (
          <article key={slug}>
            <Link className="work-category-card" href={`/work/${slug}`} data-category={slug}>
              {photo && (
                <div className="work-category-photo">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 100vw, 50vw" />
                  {photo.stockCredit && <span className="work-category-photo-credit">Illustrative photo</span>}
                </div>
              )}
              <div className="work-category-copy">
                <h3>{label}</h3>
                <p>{summary}</p>
                <span className="studio-text-link">Explore {label}</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

