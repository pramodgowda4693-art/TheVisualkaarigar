import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { StudioFrames } from "./StudioFrames";
import { Marquee } from "@/components/motion/Marquee";
import { KineticText } from "@/components/motion/KineticText";
import { siteConfig } from "@/content/site";
import { services } from "@/content/services";

const headline = ["Visual Stories,", "Crafted with Intent."];

const topics = ["live-concerts", "weddings", "commercial", "cinematography", "food-beverage", "sports"]
  .flatMap(slug => services.filter(service => service.slug === slug));

function serviceLinks(duplicate = false) {
  return topics.map(service => (
    <li key={service.slug}>
      <Link href={`/services/${service.slug}`} prefetch={false} tabIndex={duplicate ? -1 : undefined}>
        {service.title}
      </Link>
    </li>
  ));
}

export function StudioHeroStory() {
  const actions = (
    <div className="studio-actions">
      <Link className="studio-button" href="/book">Book a Shoot <ArrowUpRight size={16} aria-hidden="true" /></Link>
      <Link className="studio-button studio-button--outline" href="/work">Explore Our Work</Link>
      <a className="scroll-link" href="#selected-work" aria-label="Scroll to explore"><ArrowDown size={16} aria-hidden="true" /></a>
    </div>
  );
  return (
    <div className="opening">
      <StudioFrames actions={actions}>
        <p className="studio-kicker">{siteConfig.name}</p>
        <h1 id="home-title" aria-label={headline.join(" ")}>
          <KineticText text={headline[0]} letters /><br />
          <KineticText text={headline[1]} offset={headline[0].replaceAll(" ", "").length} letters />
        </h1>
        <p className="hero-summary">{siteConfig.description}</p>
        <p className="hero-location">Based in Bengaluru. Available for assignments across locations.</p>
      </StudioFrames>
      <div className="specialties">
        <Marquee label="Featured services" variant="services" primary={serviceLinks()} repeat={serviceLinks(true)} />
      </div>
    </div>
  );
}

export function StudioManifesto() {
  return (
    <section className="site-shell studio-section studio-manifesto" aria-labelledby="hero-manifesto-title">
      <div>
        <p className="studio-kicker">{siteConfig.contact.location}</p>
        <h2 id="hero-manifesto-title">For the moments you feel.<br />And the stories you keep.</h2>
      </div>
      <div>
        <h3>From the first conversation to the final frame.</h3>
        <p>Portraits, celebrations and stories told through photography and film.</p>
        <div className="studio-actions">
          <Link className="studio-text-link" href="/gallery">View the gallery</Link>
          <a className="studio-text-link" href="#home-services">Skip to services</a>
        </div>
      </div>
    </section>
  );
}
