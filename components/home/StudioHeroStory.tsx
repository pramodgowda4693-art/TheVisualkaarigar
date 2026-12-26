import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { siteConfig } from "@/content/site";
import { HeroPhotoSequence } from "./HeroPhotoSequence";
import { KineticText } from "@/components/motion/KineticText";
import { MotionPause } from "@/components/motion/MotionPause";
import { ImageStreamHero } from "@/components/ui/image-stream-hero";
import styles from "./StudioHeroStory.module.css";

const photographs = [
  ["portraits-in-ivory--seated-portrait", "A woman rests her arm on a stone ledge beside pink flowers"],
  ["the-yellow-diary-live--spotlit-guitarist", "A guitarist performs under a spotlight"],
  ["classical-music-on-stage--flute-on-stage", "A flautist performing on stage"],
  ["family-portraits--family-with-baby", "Two adults cradle a baby in soft natural light"],
  ["celebration-in-song--dancing-together", "Two guests smile together in a warmly lit room"],
  ["outdoor-couple-portraits--walking-together", "A couple walking hand in hand"],
  ["portraits-in-ivory--flower-close-up", "A close-up portrait with pink flowers"],
  ["open-air-live-set--backlit-vocalist", "A backlit singer at an open-air performance"],
  ["family-ceremony--garland-portrait", "A baby wearing a flower garland looks toward the camera"],
  ["festival-after-dark--orange-smoke", "A crowd beneath orange smoke at a festival"],
  ["live-music-in-colour--magenta-vocals", "A vocalist under magenta stage lighting"],
] as const;

const headline = ["Visual Stories,", "Crafted with Intent."] as const;

export function StudioHeroStory() {
  return (
    <div className={styles.story} data-site-hero>
      <section className={`site-shell ${styles.sequence}`} data-story-sequence aria-labelledby="home-title">
        <div className={styles.presentation} data-story-stage>
          <header className={styles.opening} data-story-opening data-story-copy>
            <p className={styles.brand}>{siteConfig.name}</p>
            <h1 id="home-title" className={styles.headline} data-story-headline data-opening-type aria-label={headline.join(" ")}>
              <KineticText text={headline[0]} letters /><br />
              <em data-hero-accent><KineticText text={headline[1]} offset={headline[0].replaceAll(" ", "").length} letters /></em>
            </h1>
            <p className={styles.description}>{siteConfig.description}</p>
            <p className={styles.location}>Based in Bengaluru. Available for assignments across locations.</p>
          </header>
          <HeroPhotoSequence />
          <div className={styles.heroActions}>
            <Link className="studio-button studio-button--gold" href="/book">Book a Shoot</Link>
            <Link className="studio-text-link" href="/work">Explore Our Work <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className={styles.storyControls}>
          <button type="button" className={styles.introTrigger} data-play-studio-intro aria-haspopup="dialog">
            <Play size={13} fill="currentColor" aria-hidden="true" /> Play studio intro
          </button>
          <a href="#selected-work" className={styles.explore}>Scroll to explore <ArrowDown size={14} aria-hidden="true" /></a>
          <MotionPause />
        </div>
        <div data-story-fan>
          <ImageStreamHero images={photographs.map(([file, alt]) => ({ src: `/media/thumbs/${file}.webp`, alt }))} label="Studio photographs" />
        </div>
        <section className={styles.process} data-story-process aria-labelledby="hero-process-title">
          <h2 id="hero-process-title">From the first <em>conversation</em><br /> to the final <em>frame.</em></h2>
          <p>Portraits, celebrations and stories told through photography and film.</p>
          <div className={styles.processLinks}>
            <Link className={styles.action} href="/gallery">View the gallery</Link>
            <a className={styles.action} href="#home-services">Skip to services</a>
          </div>
        </section>
      </section>
    </div>
  );
}

export function StudioManifesto() {
  return (
    <section className={styles.manifesto} data-story-manifesto aria-labelledby="hero-manifesto-title">
      <div className={`site-shell studio-section ${styles.manifestoStage}`} data-story-manifesto-stage>
        <h2 id="hero-manifesto-title" className="sr-only">For the moments you feel and the stories you keep.</h2>
        <div className={styles.track} data-story-track aria-hidden="true">
          <div className={styles.manifestoIntro} data-story-item>
            <span className={styles.sticker}>Bengaluru, India</span>
            For the moments<br />
            <em>you feel.</em>
          </div>
          <figure className={styles.manifestoPhoto} data-story-item>
            <ResponsivePhoto src="/media/thumbs/portraits-in-ivory--flower-close-up.webp" alt="" fill sizes="260px" />
          </figure>
          <div className={styles.manifestoLine} data-story-item>
            And the stories <em>you keep.</em>
          </div>
          <figure className={styles.manifestoPhoto} data-story-item>
            <ResponsivePhoto src="/media/studio/in-motion.jpg" alt="" fill sizes="260px" />
          </figure>
          <div className={styles.manifestoEnd} data-story-item>
            <span className={styles.sticker}>Photography</span>
            <span className={styles.sticker}>Cinematography</span>
            <span>The Visual Kaarigar.</span>
          </div>
        </div>
        <a className={styles.continue} href="#home-services">What we capture</a>
      </div>
    </section>
  );
}
