import Link from "next/link";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ClientBrands } from "@/components/home/ClientBrands";
import { services } from "@/content/services";
import { getWorkCategoryProjects, type WorkCategory } from "@/content/work-categories";

export function WorkCategoryPage({ category }: { category: WorkCategory }) {
  const projects = getWorkCategoryProjects(category);
  const coverage = category.services.map(slug => services.find(service => service.slug === slug));
  const enquiryService = category.slug === "stories" ? "stories" : category.services[0];
  return (
    <>
      <PageMasthead eyebrow={category.label} title={category.headline} description={category.introduction} photo={category.photo}>
        <Link className="studio-button studio-button--gold" href={`/book?service=${enquiryService}`}>{category.enquiry}</Link>
        <Link className="studio-text-link" href="/work">All Work</Link>
      </PageMasthead>
      <section className="studio-section site-shell service-description" aria-labelledby="coverage-title">
        <h2 className="studio-title" id="coverage-title">What we <em>capture.</em></h2>
        <div>
          <p>{category.detail}</p>
          <ul className="category-service-links">
            {coverage.map(service => service && <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.title}</Link></li>)}
            {category.slug === "stories" && <li><Link href="/gallery/portraits">Portrait photographs</Link></li>}
          </ul>
        </div>
      </section>
      {category.slug === "food-beverage" && <ClientBrands />}
      {projects.length > 0 && (
        <section className="studio-section site-shell" aria-labelledby="category-projects-title">
          <div className="section-heading">
            <h2 className="studio-title" id="category-projects-title">Explore the <em>projects.</em></h2>
            {category.gallery && <Link className="studio-text-link" href={category.gallery}>Browse the Gallery</Link>}
          </div>
          <div className="portfolio-mosaic">
            {projects.map(project => <ProjectCard key={project.id} project={project} sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" />)}
          </div>
        </section>
      )}
    </>
  );
}
