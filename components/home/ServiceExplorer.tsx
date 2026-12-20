import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import Link from "next/link";
import { featuredWorkCategories } from "@/content/work-categories";
import { services } from "@/content/services";
import { Marquee } from "@/components/motion/Marquee";
import { KineticText } from "@/components/motion/KineticText";

const moreServices = [
  { href: "/services/corporate-events", label: "Corporate photography" },
  { href: "/services/commercial", label: "Commercial photography" },
  { href: "/services/cinematography", label: "Cinematography" },
];

export function ServiceExplorer() {
  const categories = [
    ...featuredWorkCategories.map(({ slug, label }) => ({ href: `/work/${slug}`, label })),
    ...moreServices,
  ];
  function serviceLinks(duplicate: boolean) {
    return categories.map(({ href, label }) => (
      <li key={href}><Link href={href} tabIndex={duplicate ? -1 : undefined}>{label}</Link></li>
    ));
  }

  return (
    <section className="studio-section site-shell" id="home-services" tabIndex={-1} aria-labelledby="home-services-title">
      <div className="section-heading">
        <div>
          <p className="studio-kicker">What we capture</p>
          <h2 className="studio-title" id="home-services-title" aria-label="Four creative worlds. One thoughtful approach.">
            <KineticText text="Four creative worlds." /><br /><em><KineticText text="One thoughtful approach." offset={3} /></em>
          </h2>
        </div>
        <Link className="studio-text-link" href="/services">View all services</Link>
      </div>
      <Marquee label="Explore service categories" variant="services" primary={serviceLinks(false)} repeat={serviceLinks(true)} />
      <div className="home-service-index">
        {featuredWorkCategories.map(({ slug, label, summary, photo, services: related }) => (
          <article key={slug}>
            <Link className="work-category-card" href={`/work/${slug}`} data-category={slug}>
              {photo && (
                <div className="work-category-photo">
                  <ResponsivePhoto src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 90vw, 48vw" />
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
        {moreServices.map(({ href, label }) => <Link key={href} className="studio-text-link" href={href}>{label}</Link>)}
      </nav>
    </section>
  );
}

