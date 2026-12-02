import type { Metadata } from "next";
import Link from "next/link";
import { StudioHeroStory } from "@/components/home/StudioHeroStory";
import { SelectedWork } from "@/components/home/SelectedWork";
import { StudioStory } from "@/components/home/StudioStory";
import { ServiceExplorer } from "@/components/home/ServiceExplorer";
import { FAQPreview } from "@/components/home/FAQPreview";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { ClientVoices } from "@/components/home/ClientVoices";
import { StudioExperience } from "@/components/home/StudioExperience";

export const metadata: Metadata = {
  title: { absolute: "The Visual Kaarigar | Bengaluru Photography & Cinematography" },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <StudioHeroStory />
      <ServiceExplorer />
      <SelectedWork />
      <StudioStory />
      <StudioExperience />
      <ProcessSteps />
      <ClientVoices />
      <FAQPreview expanded />
      <section className="home-enquiry studio-section" aria-labelledby="home-enquiry-title">
        <div className="site-shell">
          <h2 className="studio-title" id="home-enquiry-title">Let’s create something <em>meaningful.</em></h2>
          <p>Have a story to tell, a brand to build or an experience to capture?</p>
          <p>Whether it’s a personal celebration, a creative commission, a brand campaign or a live experience, we’d love to hear what you have in mind.</p>
          <div className="studio-actions">
            <Link className="studio-button studio-button--gold" href="/book">Start a Project</Link>
            <Link className="studio-button studio-button--outline" href="/contact">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}

