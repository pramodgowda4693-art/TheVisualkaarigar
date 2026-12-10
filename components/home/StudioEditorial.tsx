import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import Link from "next/link";
import { siteConfig } from "@/content/site";

export function StudioIntroduction() {
  return (
    <section className="studio-section site-shell editorial-split" aria-labelledby="studio-intro-title">
      <h2 className="studio-title" id="studio-intro-title">Photography and film <em>from Bengaluru.</em></h2>
      <div className="editorial-copy">
        <p>We’re a four-person creative team photographing people, brands, celebrations and live performances. Tell us what matters to you, and we’ll work with you on how to photograph or film it.</p>
        <Link className="studio-text-link" href="/about">Meet the studio</Link>
      </div>
    </section>
  );
}

export function BehindTheLens() {
  return (
    <section className="studio-section site-shell editorial-split editorial-split--photo" aria-labelledby="behind-the-lens-title">
      <div>
        <h2 className="studio-title" id="behind-the-lens-title">Behind <em>the lens.</em></h2>
        <div className="editorial-copy">
          <p>Before a live set, we establish where we can work, when the light is likely to change and which parts of the performance matter most to cover. For a celebration or brand shoot, the same conversation shapes the shot list and timing.</p>
          <Link className="studio-text-link" href="/work/open-air-live-set">See the open-air set</Link>
        </div>
      </div>
      <figure className="studio-documentary">
        <div className="studio-documentary-image">
          <ResponsivePhoto
            src="/media/projects/open-air-live-set/views-from-the-stage.webp"
            alt="Three views of a live show from behind the performers"
            fill
            sizes="(max-width: 700px) 90vw, 42vw"
          />
        </div>
        <figcaption>TVK’s view from the stage at an open-air performance.</figcaption>
      </figure>
    </section>
  );
}

export function StudioTeam() {
  return (
    <section className="studio-section site-shell editorial-split" aria-labelledby="studio-team-title">
      <h2 className="studio-title" id="studio-team-title">Four perspectives.<br /><em>Meet Team TVK.</em></h2>
      <div className="editorial-copy">
        <p>{siteConfig.contact.leadCreative}, our lead creative, works with the Bengaluru team across planning, photography, cinematography and editing. The crew and coverage are agreed around the brief.</p>
        <Link className="studio-text-link" href="/about">About The Visual Kaarigar</Link>
      </div>
    </section>
  );
}

export function StudioExperienceNotes() {
  return (
    <section className="studio-section site-shell editorial-split" aria-labelledby="studio-experience-notes-title">
      <h2 className="studio-title" id="studio-experience-notes-title">Working <em>with TVK.</em></h2>
      <div className="editorial-copy">
        <p>We use the brief to decide where we can give you direction and where it makes more sense to let moments unfold. Before the shoot, we agree on priorities, access and coverage. Afterwards, we select and edit the work for the way you intend to use it.</p>
      </div>
    </section>
  );
}

export function QuotePreview() {
  return (
    <section className="studio-section site-shell editorial-split" aria-labelledby="home-quote-title">
      <h2 className="studio-title" id="home-quote-title">A quote <em>for your shoot.</em></h2>
      <div className="editorial-copy">
        <p>Coverage, shoot duration, crew, travel, editing, deliverables and usage all shape the quote. Tell us what you’re planning, and we’ll discuss the scope with you.</p>
        <div className="studio-actions">
          <Link className="studio-button studio-button--gold" href="/book">Request a Quote</Link>
          <Link className="studio-text-link" href="/pricing">What goes into a quote</Link>
        </div>
      </div>
    </section>
  );
}
