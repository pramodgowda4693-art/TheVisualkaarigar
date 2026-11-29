import { HeroSection } from "@/components/home/HeroSection";
import { StudioHeroStory } from "@/components/home/StudioHeroStory";
import { SelectedWork } from "@/components/home/SelectedWork";
import { StudioStory } from "@/components/home/StudioStory";
import { ServiceExplorer } from "@/components/home/ServiceExplorer";
import { FAQPreview } from "@/components/home/FAQPreview";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { ScrollStory } from "@/components/home/ScrollStory";
import { ClientVoices } from "@/components/home/ClientVoices";
import { GalleryPreview } from "@/components/home/GalleryPreview";
export default function HomePage() {
  return (
    <>
      <StudioHeroStory />
      <HeroSection />
      <StudioStory />
      <SelectedWork />
      <ScrollStory />
      <ServiceExplorer />
      <GalleryPreview />
      <ProcessSteps />
      <ClientVoices />
      <FAQPreview />
    </>
  );
}

