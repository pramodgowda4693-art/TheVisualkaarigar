import {notFound} from "next/navigation";
import type {Metadata} from "next";
import Link from "next/link";
import {categories} from "@/content/categories";
import {getProjectBySlug,getProjectsByCategory,isProjectIndexable} from "@/content/projects";
import {PageMasthead} from "@/components/layout/PageMasthead";
import {ProjectGallery} from "@/components/work/ProjectGallery";
import {ProjectCard} from "@/components/work/ProjectCard";
import { WorkCategoryPage } from "@/components/work/WorkCategoryPage";
import { getWorkCategory, projectEnquiryHref, workCategories } from "@/content/work-categories";

export function generateStaticParams() {
  return [...workCategories, ...getProjectsByCategory("all")].map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const category = getWorkCategory(params.slug);
  if (category) {
    const title = `${category.label} Photography & Film`;
    const canonical = `/work/${category.slug}`;
    return {
      title,
      description: category.summary,
      alternates: { canonical },
      openGraph: { title, description: category.summary, url: canonical, images: category.photo ? [{ url: category.photo.src, alt: category.photo.alt }] : [] },
    };
  }

  const project = getProjectBySlug(params.slug);
  if (!project?.published) return {};
  const canonical = `/work/${project.slug}`;
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical },
    openGraph: { title: project.title, description: project.description, url: canonical, images: [{ url: project.coverImage.src, alt: project.coverImage.alt }] },
    robots: { index: isProjectIndexable(project), follow: true },
  };
}
export default function ProjectPage({params}:{params:{slug:string}}){
 const category = getWorkCategory(params.slug);
 if (category) return <WorkCategoryPage category={category} />;
 const project=getProjectBySlug(params.slug);if(!project?.published)notFound();
 const published=getProjectsByCategory("all"),index=published.indexOf(project),next=published[(index+1)%published.length],previous=published[(index-1+published.length)%published.length];
 const related=published.filter(p=>p!==project&&p.category.some(c=>project.category.includes(c))).slice(0,2);
 return <><PageMasthead eyebrow={categories.find(c=>c.slug===project.category[0])?.label??"Project story"} title={<>{project.title}<em>.</em></>} description={project.description}><Link className="studio-button studio-button--gold" href={projectEnquiryHref(project)}>Enquire About a Similar Shoot</Link><Link className="studio-text-link" href="/work">All project stories</Link></PageMasthead>
 <ProjectGallery photos={[project.coverImage,...project.gallery]}/>
 {related.length>0&&<section className="studio-section site-shell"><div className="section-heading"><h2 className="studio-title">Keep <em>looking.</em></h2><Link className="studio-text-link" href={projectEnquiryHref(project)}>Plan a Shoot</Link></div><div className="case-related__grid">{related.map(p=><ProjectCard key={p.id} project={p} sizes="(max-width: 600px) 100vw, 50vw"/>)}</div></section>}
 <div className="site-shell"><nav className="project-nav" aria-label="More project stories"><Link href={`/work/${previous.slug}`}><p>Previous story</p><h3>{previous.title}</h3></Link><Link href={`/work/${next.slug}`}><p>Next story</p><h3>{next.title}</h3></Link></nav></div></>;
}

