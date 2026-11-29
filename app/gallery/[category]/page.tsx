import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {categories} from "@/content/categories";
import {PageMasthead} from "@/components/layout/PageMasthead";
import {GalleryCollection} from "@/components/work/GalleryCollection";
import {getGalleryPhotos} from "@/content/gallery";
export function generateStaticParams(){return categories.filter(c=>c.slug!=="all").map(c=>({category:c.slug}));}
export function generateMetadata({params}:{params:{category:string}}):Metadata{const c=categories.find(c=>c.slug===params.category);return c?{title:`${c.label} Gallery`,description:c.description,alternates:{canonical:`/gallery/${c.slug}`},robots:{index:getGalleryPhotos(c.slug).length>0,follow:true}}:{};}
export default function GalleryCategory({params}:{params:{category:string}}){const c=categories.find(c=>c.slug===params.category);if(!c)notFound();return <><PageMasthead eyebrow="Through our lens" title={<>{c.label}<em>.</em></>} description={c.description}/><GalleryCollection category={c.slug}/></>;}

