import type {MetadataRoute} from "next";
import {isProjectIndexable,projects} from "@/content/projects";
import {services} from "@/content/services";
import {categories} from "@/content/categories";
import {getGalleryPhotos} from "@/content/gallery";
import {siteConfig} from "@/content/site";
import {workCategories} from "@/content/work-categories";
export default function sitemap():MetadataRoute.Sitemap{
 const routes=["","/work","/gallery","/services","/about","/contact","/book","/pricing","/privacy","/terms",...workCategories.map(c=>`/work/${c.slug}`),...services.map(s=>`/services/${s.slug}`),...projects.filter(isProjectIndexable).map(p=>`/work/${p.slug}`),...categories.filter(c=>c.slug!=="all"&&getGalleryPhotos(c.slug).length>0).map(c=>`/gallery/${c.slug}`)];
 return routes.map(route=>({url:`${siteConfig.url}${route}`,changeFrequency:"monthly",priority:route===""?1:.7}));
}

