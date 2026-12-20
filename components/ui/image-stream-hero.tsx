import { Marquee } from "@/components/motion/Marquee";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";

export type StreamImage = { src: string; alt?: string };

export function ImageStreamHero({ images, label = "Photo stream" }: { images: readonly StreamImage[]; label?: string }) {
  function render(duplicate: boolean) {
    return images.map(({ src, alt }) => (
      <li key={src} className="studio-marquee-photo">
        <ResponsivePhoto src={src} alt={duplicate ? "" : alt ?? ""} fill sizes="(max-width: 700px) 150px, 260px" />
      </li>
    ));
  }

  return <Marquee label={label} variant="photos" primary={render(false)} repeat={render(true)} />;
}
