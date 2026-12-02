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
export function generateStaticParams() { return services.map(s=>({slug:s.slug})); }
export function generateMetadata({params}:{params:{slug:string}}): Metadata { const s=services.find(s=>s.slug===params.slug); return s?{title:s.title,description:s.shortDescription,alternates:{canonical:`/services/${s.slug}`}}:{}; }
export default function ServiceDetailPage({params}:{params:{slug:string}}) {
  const service=services.find(s=>s.slug===params.slug); if(!service) notFound();
  const projects=getProjectsByCategory(service.slug);
  const category = workCategories.find(item => item.services.some(slug => slug === service.slug));
  return <><PageMasthead eyebrow={service.group} title={<>{service.title}<em>.</em></>} description={service.shortDescription} photo={projects[0]?.coverImage}><Link href={`/book?service=${service.slug}`} className="studio-button studio-button--gold">Enquire About This Service</Link><a className="studio-text-link" href={siteConfig.contact.phoneHref}>Call Kartik</a>{category && <Link className="studio-text-link" href={`/work/${category.slug}`}>Explore {category.label} Work</Link>}</PageMasthead>
    <section className="studio-section site-shell service-description"><div><p className="studio-kicker">The approach</p><h2 className="studio-title">Made around<br /><em>your story.</em></h2></div><div><p>{service.fullDescription}</p><h3>Let’s talk about</h3><ul>{service.deliverables.map(d=><li key={d}>{d}</li>)}</ul><p className="muted">Coverage, deliverables and timing are agreed in your custom quote.</p></div></section>
    {projects.length>0 && <section className="studio-section site-shell"><div className="section-heading"><h2 className="studio-title">Through <em>our lens.</em></h2><Link className="studio-text-link" href={`/gallery/${service.slug}`}>View related photographs</Link></div><div className="portfolio-mosaic">{projects.slice(0,3).map(p=><ProjectCard project={p} sizes="(max-width: 700px) 100vw, 33vw" key={p.id}/>)}</div></section>}
    <ProcessSteps /><section className="studio-section site-shell studio-services__grid"><h2 className="studio-title">A few <em>details.</em></h2><div className="studio-questions">{service.faqs.map(f=><details key={f.question}><summary>{f.question}<span aria-hidden="true">+</span></summary><p>{f.answer}</p></details>)}</div></section></>;
}

