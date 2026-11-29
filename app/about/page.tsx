import type { Metadata } from "next";
import { FAQPreview } from "@/components/home/FAQPreview";
import { StudioStory } from "@/components/home/StudioStory";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { siteConfig } from "@/content/site";
export const metadata: Metadata = { title: "The Studio & Kartik Shigli", description: "Meet Team TVK, led by founder Kartik Shigli. Four perspectives, one creative vision.", alternates:{canonical:"/about"} };
export default function AboutPage() {
  return <><PageMasthead eyebrow="The studio" title={<>Behind every frame,<br /><em>a creative mind.</em></>} description="We pay attention. To the light, the people and the moments that pass between the moments. That is where our stories begin." photo={{src:"/media/projects/portraits-in-ivory/portrait-by-the-water.webp",alt:"A portrait in ivory beside green water and stone steps"}} />
    <StudioStory showLink={false} />
    <section className="founder-section studio-section site-shell"><div><p className="studio-kicker">A conversation with the founder</p><h2 className="studio-title">{siteConfig.contact.founder}</h2><p className="founder-role">Founder, The Visual Kaarigar</p></div><div><p>Every project begins with understanding what matters to you. Talk directly with Kartik about your ideas, the occasion and the photographs or film you want to create.</p><div className="studio-actions"><a href={siteConfig.contact.phoneHref} className="studio-button studio-button--gold">Call Kartik</a><a href={siteConfig.social.instagram} className="studio-text-link" target="_blank" rel="noreferrer">Meet TVK on Instagram</a></div></div></section><FAQPreview expanded /></>;
}

