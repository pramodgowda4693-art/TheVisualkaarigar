import Link from "next/link";
import { siteConfig } from "@/content/site";

export function StudioStory({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="studio-section site-shell founder-introduction" id="studio-overview" aria-labelledby="studio-story-title">
      <div>
        <p className="studio-kicker">Lead Creative</p>
        <h2 className="studio-title" id="studio-story-title">Behind The <em>Visual Kaarigar.</em></h2>
      </div>
      <div className="founder-copy">
        <h3>{siteConfig.contact.leadCreative}</h3>
        <p className="founder-role">Photographer &amp; Cinematographer</p>
        <p>I’m Kartik Shigli, the photographer and cinematographer behind The Visual Kaarigar. From heartfelt wedding moments and compelling brand stories to the energy of live music, I work with light, movement and perspective to make images that feel as vivid as the moments themselves.</p>
        <p>Alongside Team TVK, I bring a thoughtful and personal approach to every creative assignment.</p>
        {showLink && <Link className="studio-text-link" href="/about">Get to Know Us</Link>}
      </div>
    </section>
  );
}

