import {notFound} from "next/navigation";
import type {Metadata} from "next";
import Link from "next/link";
import {categories} from "@/content/categories";
import {getProjectBySlug,getProjectsByCategory,isProjectIndexable} from "@/content/projects";
import {PageMasthead} from "@/components/layout/PageMasthead";
import {ProjectGallery} from "@/components/work/ProjectGallery";
import {ProjectCard} from "@/components/work/ProjectCard";
import {siteConfig} from "@/content/site";
export function generateStaticParams(){return getProjectsByCategory("all").map(p=>({slug:p.slug}));}
export function generateMetadata({params}:{params:{slug:string}}):Metadata{const p=getProjectBySlug(params.slug);return p?{title:p.title,description:p.description,alternates:{canonical:`/work/${p.slug}`},openGraph:{images:[{url:p.coverImage.src,alt:p.coverImage.alt}]},robots:{index:isProjectIndexable(p),follow:true}}:{};}
export default function ProjectPage({params}:{params:{slug:string}}){
 const project=getProjectBySlug(params.slug);if(!project?.published)notFound();
 const published=getProjectsByCategory("all"),index=published.indexOf(project),next=published[(index+1)%published.length],previous=published[(index-1+published.length)%published.length];
 const related=published.filter(p=>p!==project&&p.category.some(c=>project.category.includes(c))).slice(0,2);
 return <><PageMasthead eyebrow={categories.find(c=>c.slug===project.category[0])?.label??"Project story"} title={<>{project.title}<em>.</em></>} description={project.description}><Link className="studio-text-link" href="/work">All project stories</Link></PageMasthead>
 <ProjectGallery photos={[project.coverImage,...project.gallery]}/>
 {related.length>0&&<section className="studio-section site-shell"><div className="section-heading"><h2 className="studio-title">Keep <em>looking.</em></h2><a className="studio-text-link" href={siteConfig.contact.phoneHref}>Plan a shoot with Kartik</a></div><div className="case-related__grid">{related.map(p=><ProjectCard key={p.id} project={p} sizes="(max-width: 600px) 100vw, 50vw"/>)}</div></section>}
 <div className="site-shell"><nav className="project-nav" aria-label="More project stories"><Link href={`/work/${previous.slug}`}><p>Previous story</p><h3>{previous.title}</h3></Link><Link href={`/work/${next.slug}`}><p>Next story</p><h3>{next.title}</h3></Link></nav></div></>;
}

