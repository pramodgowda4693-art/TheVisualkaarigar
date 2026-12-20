import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";
import { getProjectsByCategory } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { workCategories } from "@/content/work-categories";
import { categories } from "@/content/categories";
import { articlesFor } from "@/content/journal";
import { JournalLinks } from "@/components/journal/JournalCards";
import { StructuredData } from "@/components/seo/StructuredData";
import { absoluteUrl, breadcrumbSchema, organizationId, pageMetadata, webPageSchema } from "@/lib/seo";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) return {};
  const canonical = `/services/${service.slug}`;
  const cover = getProjectsByCategory(service.slug)[0]?.coverImage;
  return pageMetadata({
    title: `${service.title} in Bengaluru`,
    description: service.fullDescription,
    path: canonical, image: cover,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  const projects = getProjectsByCategory(service.slug);
  const category = workCategories.find(item => item.services.includes(service.slug));
  const related = services.filter(item => item.slug !== service.slug && (item.group === service.group || item.slug === "cinematography")).slice(0, 4);
  const enquiry = `/book?service=${service.slug}`;
  const path = `/services/${service.slug}`;
  return (
    <>
      <StructuredData nodes={[
        webPageSchema(path, service.title, service.fullDescription),
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.title, path }]),
        { "@type": "Service", name: service.title, description: service.fullDescription, url: absoluteUrl(path),
          provider: { "@id": organizationId }, areaServed: { "@type": "City", name: "Bengaluru" } },
      ]} />
      <PageMasthead eyebrow={service.group} title={service.title} description={service.shortDescription} photo={projects[0]?.coverImage ?? category?.photo}>
        <Link className="studio-button studio-button--gold" href={enquiry}>Request a Quote</Link>
        <a className="studio-text-link" href={siteConfig.contact.phoneHref}>Call Kartik</a>
        {category && <Link className="studio-text-link" href={`/work/${category.slug}`}>Explore {category.label} Work</Link>}
      </PageMasthead>
      <section className="studio-section site-shell service-description" aria-labelledby="service-approach">
        <div>
          <h2 className="studio-title" id="service-approach">Planning <em>your shoot.</em></h2>
        </div>
        <div>
          <p>{service.fullDescription}</p>
          <h3>What to share with us</h3>
          <ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
          <h3>Coverage and final files</h3>
          <p>Depending on the brief, we can discuss edited photographs, film or both, as well as the file sizes and formats you need. Let us know where you’ll use the work and if you have a delivery deadline.</p>
          <Link className="studio-text-link" href="/pricing">See what shapes your quote</Link>
        </div>
      </section>
      {projects.length > 0 && <section className="studio-section site-shell">
        <div className="section-heading"><h2 className="studio-title">Related <em>work.</em></h2><Link className="studio-text-link" href={categories.some(item => item.slug === service.slug) ? `/gallery/${service.slug}` : "/gallery"}>View related photographs</Link></div>
        <div className="portfolio-mosaic">{projects.slice(0, 3).map(project => <ProjectCard project={project} sizes="(max-width: 700px) 100vw, 33vw" key={project.id} />)}</div>
      </section>}
      <ProcessSteps />
      <JournalLinks articles={articlesFor(service.slug)} />
      <section className="studio-section site-shell studio-services__grid">
        <h2 className="studio-title">Before <em>you book.</em></h2>
        <div className="studio-questions">{service.faqs.map(faq => <details key={faq.question} name="service-faq"><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
        <div className="studio-actions">
          <Link className="studio-button studio-button--gold" href={enquiry}>Start an Enquiry</Link>
          {related.map(item => <Link className="studio-text-link" key={item.slug} href={`/services/${item.slug}`}>{item.title}</Link>)}
        </div>
      </section>
    </>
  );
}
