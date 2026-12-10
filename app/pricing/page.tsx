import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { services } from "@/content/services";
import { FAQPreview } from "@/components/home/FAQPreview";
import { siteConfig } from "@/content/site";
export const metadata = pageMetadata({"title":"Pricing & Custom Quotes","description":"Plan the right photography coverage with a custom quote from Kartik Shigli at TVK.","path":"/pricing"});
export default function PricingPage() {
  return <><PageMasthead eyebrow="The right fit for your story" title={<>Considered work.<br /><em>Personalised quotes.</em></>} description="Every shoot has its own rhythm and requirements. We build your quote around the coverage, creative scope and final work you need."><a href={siteConfig.contact.phoneHref} className="studio-button studio-button--gold">Discuss a custom quote</a></PageMasthead>
    <section className="studio-section site-shell"><div className="section-heading"><h2 className="studio-title">What shapes<br /><em>your quote.</em></h2></div><div className="process-grid">{[["Coverage","Dates, shoot duration, venues and travel between locations."],["Creative scope","The shot list, direction, crew and production requirements."],["Final work","Photography, film, editing, delivery formats and your preferred deadline."],["Usage","Tell us whether the work is for personal use, your website, social channels, print or paid campaigns."]].map(([title,body])=><div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div></section>
    <section className="studio-section site-shell"><h2 className="studio-title">Start with <em>your occasion.</em></h2><div className="quote-list">{services.map(s=><div key={s.slug}><div><h3>{s.title}</h3><p>Request a custom quote</p></div><Link className="studio-text-link" href={`/book?service=${s.slug}`}>Prepare an enquiry</Link></div>)}</div></section><FAQPreview /></>;
}

