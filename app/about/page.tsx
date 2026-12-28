import { absoluteUrl, organizationId, pageMetadata, webPageSchema } from "@/lib/seo";
import { StructuredData } from "@/components/seo/StructuredData";
import Link from "next/link";
import { FAQPreview } from "@/components/home/FAQPreview";
import { StudioStory } from "@/components/home/StudioStory";
import { StudioExperience } from "@/components/home/StudioExperience";
import { BehindTheLens, StudioExperienceNotes } from "@/components/home/StudioEditorial";
import { StudioIntro } from "@/components/layout/StudioIntro";
import { PageMasthead } from "@/components/layout/PageMasthead";
import { siteConfig } from "@/content/site";
const title = "The Studio & Kartik Shigli";
const description = "Meet the Bengaluru photography and cinematography team at The Visual Kaarigar, led by Kartik Shigli.";
export const metadata = pageMetadata({ title, description, path: "/about" });
export default function AboutPage() {
  return <>
    <StructuredData nodes={[
      { ...webPageSchema("/about", title, description), "@type": "AboutPage" },
      { "@type": "Person", "@id": absoluteUrl("/about#kartik-shigli"), name: siteConfig.contact.leadCreative, jobTitle: "Lead Creative", worksFor: { "@id": organizationId } },
    ]} />
    <PageMasthead eyebrow="The Studio" title={<>Meet <em>Team TVK.</em></>} description="We’re a four-person photography and cinematography studio led by Kartik Shigli. We look for honest expressions, beautiful light and the small details that make a story yours.">
      <StudioIntro />
    </PageMasthead>
    <StudioStory showLink={false} />
    <StudioExperience />
    <BehindTheLens />
    <StudioExperienceNotes />
    <section className="studio-section site-shell founder-introduction">
      <h2 className="studio-title">Four perspectives.<br /><em>One creative vision.</em></h2>
      <div className="founder-copy">
        <p>Every assignment starts with what matters to you. We work together on the creative direction, then use light, movement and perspective to capture the people and atmosphere that give the project its character.</p>
        <p>Based in Bengaluru, we’re available for photography, cinematography and creative collaborations across locations. The crew and coverage are agreed around the brief.</p>
        <div className="studio-actions">
          <Link className="studio-button studio-button--gold" href="/book">Book a Shoot</Link>
          <a className="studio-text-link" href={siteConfig.social.instagram} target="_blank" rel="noreferrer">Meet TVK on Instagram</a>
        </div>
      </div>
    </section>
    <FAQPreview expanded />
  </>;
}

