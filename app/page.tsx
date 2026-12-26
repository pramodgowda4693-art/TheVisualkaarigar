import type { Metadata } from "next";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import Link from "next/link";
import { StudioHeroStory, StudioManifesto } from "@/components/home/StudioHeroStory";
import { SelectedWork } from "@/components/home/SelectedWork";
import { ServiceExplorer } from "@/components/home/ServiceExplorer";
import { FAQPreview } from "@/components/home/FAQPreview";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { ClientBrands } from "@/components/home/ClientBrands";
import { StudioExperience } from "@/components/home/StudioExperience";
import { ImageStreamHero } from "@/components/ui/image-stream-hero";
import { BehindTheLens, QuotePreview, StudioExperienceNotes, StudioIntroduction, StudioTeam } from "@/components/home/StudioEditorial";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { ClientVoices } from "@/components/home/ClientVoices";
import { siteConfig } from "@/content/site";
import { JournalPreview } from "@/components/journal/JournalPreview";
import { StructuredData } from "@/components/seo/StructuredData";
import { pageMetadata, webPageSchema } from "@/lib/seo";
import styles from "./home.module.css";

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

const title = "The Visual Kaarigar | Bengaluru Photography & Cinematography";
const description = "The Visual Kaarigar is a Bengaluru photography and cinematography studio for weddings, portraits, brands and live events. Explore the work and plan a shoot.";
export const metadata: Metadata = { ...pageMetadata({ title, description, path: "/" }), title: { absolute: title } };

export default function HomePage() {
  return (
    <>
      <StructuredData nodes={[webPageSchema("/", title, description)]} />
      <div className={styles.sky} data-home-sky aria-hidden="true" />
      <StudioHeroStory />
      <SelectedWork />
      <ClientBrands />
      <StudioIntroduction />
      <ServiceExplorer />
      <StudioManifesto />
      <section className="site-shell py-5" aria-label="Photo stream">
        <ImageStreamHero images={streamImages} />
      </section>
      <StudioExperience />
      <GalleryPreview />
      <BehindTheLens />
      <StudioTeam />
      <StudioExperienceNotes />
      <ProcessSteps />
      <ClientVoices />
      <QuotePreview />
      <FAQPreview expanded />
      <JournalPreview />
      <section className="home-enquiry studio-section" aria-labelledby="home-enquiry-title">
        <div className="site-shell home-enquiry-layout">
          <div>
            <h2 className="studio-title" id="home-enquiry-title">Let’s create something <em>meaningful.</em></h2>
            <p>Tell us what you’re planning, when it’s happening and what you’d like us to capture.</p>
            <div className="studio-actions">
              <Link className="studio-button studio-button--gold" href="/book">Book a Shoot</Link>
              <a className="studio-button studio-button--outline" href={siteConfig.contact.phoneHref}>Call Kartik</a>
              <a className="studio-text-link" href={siteConfig.social.instagram}>Instagram</a>
            </div>
          </div>
          <div className="home-enquiry-photo">
            <ResponsivePhoto src="/media/projects/outdoor-couple-portraits/hands-and-fabric.webp" alt="A couple holding hands during an outdoor portrait session" fill sizes="(max-width: 700px) 90vw, 36vw" />
          </div>
        </div>
      </section>
    </>
  );
}

