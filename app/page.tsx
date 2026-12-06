import type { Metadata } from "next";
import Link from "next/link";
import { StudioHeroStory } from "@/components/home/StudioHeroStory";
import { SelectedWork } from "@/components/home/SelectedWork";
import { ServiceExplorer } from "@/components/home/ServiceExplorer";
import { FAQPreview } from "@/components/home/FAQPreview";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { ClientBrands } from "@/components/home/ClientBrands";
import { StudioExperience } from "@/components/home/StudioExperience";
import { ImageStreamHero } from "@/components/ui/image-stream-hero";

// Optimized copies of originals in /images, matched in content/gallery-manifest.json.
const streamImages = [
  "live-vocal-performance--performance",
  "outdoor-couple-portraits--couple-portrait",
  "festival-after-dark--green-lasers",
  "family-portraits--family-with-baby",
  "the-yellow-diary-live--yellow-diary-stage",
  "family-ceremony--decorated-cradle",
  "live-music-in-colour--magenta-vocals",
  "celebration-in-song--dancing-together",
  "open-air-live-set--blue-stage-light",
].map(photo => ({ src: `/media/thumbs/${photo}.webp` }));

export const metadata: Metadata = {
  title: { absolute: "The Visual Kaarigar | Bengaluru Photography & Cinematography" },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <StudioHeroStory />
      <section className="site-shell py-5" aria-label="Photo stream">
        <ImageStreamHero images={streamImages} axis={50} />
      </section>
      <StudioExperience />
      <ServiceExplorer />
      <SelectedWork />
      <ProcessSteps />
      <ClientBrands />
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

