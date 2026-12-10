import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import Link from "next/link";
import { featuredWorkCategories } from "@/content/work-categories";
import { services } from "@/content/services";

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
        {featuredWorkCategories.map(({ slug, label, summary, photo, services: related }) => (
          <article key={slug}>
            <Link className="work-category-card" href={`/work/${slug}`} data-category={slug}>
              {photo && (
                <div className="work-category-photo">
                  <ResponsivePhoto src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 100vw, 50vw" />
                  {photo.stockCredit && <span className="work-category-photo-credit">Illustrative photo</span>}
                </div>
              )}
              <div className="work-category-copy">
                <h3>{label}</h3>
                <p>{summary}</p>
                <span className="studio-text-link">Explore {label}</span>
              </div>
            </Link>
            <details className="service-coverage-details">
              <summary>Plan a {label.toLowerCase()} shoot</summary>
              <ul>
                {related.slice(0, 3).map(id => {
                  const service = services.find(item => item.slug === id);
                  return service && <li key={id}><Link href={`/services/${id}`}>{service.title}</Link></li>;
                })}
              </ul>
            </details>
          </article>
        ))}
      </div>
      <nav className="studio-actions" aria-label="More photography and film services">
        <Link className="studio-text-link" href="/services/corporate-events">Corporate photography</Link>
        <Link className="studio-text-link" href="/services/commercial">Commercial photography</Link>
        <Link className="studio-text-link" href="/services/cinematography">Cinematography</Link>
      </nav>
    </section>
  );
}

