import type { Metadata } from "next";
import Link from "next/link";
import { FAQPreview } from "@/components/home/FAQPreview";
import { StudioStory } from "@/components/home/StudioStory";
import { StudioExperience } from "@/components/home/StudioExperience";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { siteConfig } from "@/content/site";
export const metadata: Metadata = { title: "The Studio & Kartik Shigli", description: "Meet Team TVK, led by lead creative Kartik Shigli. Four perspectives, one creative vision.", alternates:{canonical:"/about"} };
export default function AboutPage() {
  return <><PageMasthead eyebrow="The Studio" title={<>Meet <em>Team TVK.</em></>} description="We’re a four-person photography and cinematography studio led by Kartik Shigli. We look for honest expressions, beautiful light and the small details that make a story yours." />
    <StudioStory showLink={false} />
    <StudioExperience />
    <section className="studio-section site-shell founder-introduction">
      <h2 className="studio-title">Four perspectives.<br /><em>One creative vision.</em></h2>
      <div className="founder-copy">
        <p>Every assignment starts with what matters to you. We work together on the creative direction, then use light, movement and perspective to capture the people and atmosphere that give the project its character.</p>
        <p>Based in Bengaluru, we’re available for photography, cinematography and creative collaborations across locations.</p>
        <div className="studio-actions">
          <Link className="studio-button studio-button--gold" href="/book">Book a Shoot</Link>
          <a className="studio-text-link" href={siteConfig.social.instagram} target="_blank" rel="noreferrer">Meet TVK on Instagram</a>
        </div>
      </div>
    </section>
    <FAQPreview expanded />
  </>;
}

