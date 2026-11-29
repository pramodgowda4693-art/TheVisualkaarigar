import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { services } from "@/content/services";
import { FAQPreview } from "@/components/home/FAQPreview";
export const metadata: Metadata = { title: "Photography & Film Services", description: "Photography for brands, corporate events, food, weddings, live performances and personal celebrations.", alternates: {canonical:"/services"} };
export default function ServicesPage() {
  return <><PageMasthead eyebrow="What we do" title={<>Your world.<br /><em>Our perspective.</em></>} description="Thoughtful photography and films, shaped around your people, your brand and the moments that matter." />
    <section className="site-shell service-collections">{["Commercial","Events","Celebrations"].map(group=><div className="service-collection" key={group}><h2>{group}</h2><div>{services.filter(s=>s.group===group).map(s=><Link className="service-row" key={s.slug} href={`/services/${s.slug}`}><h3>{s.title}</h3><p>{s.shortDescription}</p><span className="studio-text-link">Explore service</span></Link>)}</div></div>)}</section><FAQPreview /></>;
}

