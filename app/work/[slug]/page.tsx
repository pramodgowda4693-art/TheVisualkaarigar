import {notFound} from "next/navigation";
import type {Metadata} from "next";
import Link from "next/link";
import {categories} from "@/content/categories";
import {getProjectBySlug,getProjectsByCategory,isProjectIndexable} from "@/content/projects";
import {PageMasthead} from "@/components/layout/PageMasthead";
import {ProjectGallery} from "@/components/work/ProjectGallery";
import {ProjectCard} from "@/components/work/ProjectCard";
import { WorkCategoryPage } from "@/components/work/WorkCategoryPage";
import { articlesFor } from "@/content/journal";
import { JournalLinks } from "@/components/journal/JournalCards";
import { StructuredData } from "@/components/seo/StructuredData";
import { absoluteUrl, breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import { getWorkCategory, getProjectService, projectEnquiryHref, workCategories } from "@/content/work-categories";

export function generateStaticParams() {
  return [...workCategories, ...getProjectsByCategory("all")].map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getWorkCategory(slug);
  if (category) {
    const title = `${category.label} Photography & Film`;
    const canonical = `/work/${category.slug}`;
    return pageMetadata({ title, description: category.summary, path: canonical, image: category.photo });
  }

  const project = getProjectBySlug(slug);
  if (!project?.published) return {};
  const canonical = `/work/${project.slug}`;
  return pageMetadata({
    title: project.title,
    description: project.description,
    path: canonical, image: project.coverImage, index: isProjectIndexable(project),
  });
}
export default async function ProjectPage({params}:Props){
 const { slug } = await params;
 const category = getWorkCategory(slug);
 const canonical = `/work/${slug}`;
 if (category) return <><StructuredData nodes={[webPageSchema(canonical, category.label, category.summary), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }, { name: category.label, path: canonical }])]} /><WorkCategoryPage category={category} /></>;
 const project=getProjectBySlug(slug);if(!project?.published)notFound();
 const published=getProjectsByCategory("all"),index=published.indexOf(project),next=published[(index+1)%published.length],previous=published[(index-1+published.length)%published.length];
 const related=published.filter(p=>p!==project&&p.category.some(c=>project.category.includes(c))).slice(0,2);
 const service = getProjectService(project);
 const nodes: object[] = [webPageSchema(canonical, project.title, project.description), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }, { name: project.title, path: canonical }])];
 if (isProjectIndexable(project)) nodes.push({ "@type": "ImageObject", contentUrl: absoluteUrl(project.coverImage.src), caption: project.coverImage.alt });
 return <><StructuredData nodes={nodes} /><PageMasthead eyebrow={categories.find(c=>c.slug===project.category[0])?.label??"Project story"} title={<>{project.title}<em>.</em></>} description={project.description} photo={project.coverImage}><Link className="studio-button studio-button--gold" href={projectEnquiryHref(project)}>Enquire About a Similar Shoot</Link><Link className="studio-text-link" href="/work">All project stories</Link>{service && service !== "stories" && <Link className="studio-text-link" href={`/services/${service}`}>See the service</Link>}</PageMasthead>
 <ProjectGallery photos={[project.coverImage,...project.gallery]}/>
 {related.length>0&&<section className="studio-section site-shell"><div className="section-heading"><h2 className="studio-title">Keep <em>looking.</em></h2><Link className="studio-text-link" href={projectEnquiryHref(project)}>Plan a Shoot</Link></div><div className="case-related__grid">{related.map(p=><ProjectCard key={p.id} project={p} sizes="(max-width: 600px) 100vw, 50vw"/>)}</div></section>}
 <JournalLinks articles={articlesFor(service ?? "", project.slug)} />
 <div className="site-shell"><nav className="project-nav" aria-label="More project stories"><Link href={`/work/${previous.slug}`}><p>Previous story</p><p className="project-nav__title">{previous.title}</p></Link><Link href={`/work/${next.slug}`}><p>Next story</p><p className="project-nav__title">{next.title}</p></Link></nav></div></>;
}

