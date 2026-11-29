import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site";

export function HeroSection() {
  return (
    <section id="studio-overview" className="exhibition-hero studio-overview site-shell" tabIndex={-1} aria-labelledby="studio-overview-title">
      <div className="hero-topline"><span className="studio-kicker">The Visual Kaarigar</span><span>Photography & visual storytelling</span></div>
      <div className="hero-heading">
        <h2 id="studio-overview-title">Life, beautifully<br /><em>framed.</em></h2>
        <div className="hero-intro">
          <p>For the moments you feel.<br />And the stories you keep.</p>
          <p>Thoughtful photography and films for brands, people and everything worth remembering.</p>
          <div className="studio-actions">
            <Link className="studio-button studio-button--gold" href="/work">Explore our work</Link>
            <a className="studio-text-link" href={siteConfig.contact.phoneHref}>Plan your shoot</a>
          </div>
        </div>
      </div>
      <div className="hero-photographs">
        <Link href="/work/portraits-in-ivory" className="hero-support hero-support--left">
          <Image src="/media/projects/portraits-in-ivory/portrait-on-stone-steps.webp" alt="An ivory and gold sari, warm stone and an unhurried portrait" fill sizes="(max-width: 600px) 25vw, 21vw" />
          <span>People & presence</span>
        </Link>
        <Link href="/work/outdoor-couple-portraits" className="hero-feature">
          <picture><source media="(max-width: 599px)" srcSet="/media/projects/outdoor-couple-portraits/portrait-through-greenery.webp" /><Image src="/media/projects/outdoor-couple-portraits/couple-portrait.webp" alt="A couple sharing a quiet moment in soft natural light" fill sizes="(max-width: 600px) 75vw, 48vw" /></picture>
          <span>The quiet in between</span>
        </Link>
        <Link href="/work/the-yellow-diary-live" className="hero-support hero-support--right">
          <Image src="/media/projects/the-yellow-diary-live/spotlit-guitarist.webp" alt="A vocalist performing beneath bright white stage lights" fill sizes="(max-width: 600px) 25vw, 21vw" />
          <span>Energy & atmosphere</span>
        </Link>
      </div>
      <div className="hero-footnote"><span>Real people. Real moments. A different perspective.</span><a href="#selected-work">Discover the stories ↓</a></div>
    </section>
  );
}

