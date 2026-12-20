import { Fragment, type CSSProperties } from "react";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/content/site";
import { HeroPhotoSequence } from "./HeroPhotoSequence";
import { KineticText } from "@/components/motion/KineticText";
import { MotionPause } from "@/components/motion/MotionPause";
import { ImageStreamHero } from "@/components/ui/image-stream-hero";
import styles from "./StudioHeroStory.module.css";

const photographs = [
  ["family-portraits--family-with-baby", "Two adults cradle a baby in soft natural light"],
  ["portraits-in-ivory--seated-portrait", "A woman rests her arm on a stone ledge beside pink flowers"],
  ["the-yellow-diary-live--spotlit-guitarist", "A guitarist performs under a spotlight"],
  ["celebration-in-song--dancing-together", "Two guests smile together in a warmly lit room"],
  ["live-music-in-colour--magenta-vocals", "A vocalist under magenta stage lighting"],
  ["family-ceremony--garland-portrait", "A baby wearing a flower garland looks toward the camera"],
  ["portraits-in-ivory--flower-close-up", "A close-up portrait with pink flowers"],
  ["festival-after-dark--orange-smoke", "A crowd beneath orange smoke at a festival"],
  ["outdoor-couple-portraits--walking-together", "A couple walking hand in hand"],
  ["classical-music-on-stage--flute-on-stage", "A flautist performing on stage"],
  ["open-air-live-set--backlit-vocalist", "A backlit singer at an open-air performance"],
] as const;

const pixelArt = [
  ["........k", "......kkb", "....kkwkb", "..kkwwkb.", "kkwwwkbb.", "..kkkbb..", "....kb...", "....k....", "........."],
  [".........", "..kkk....", "kkkkkkkkk", "kbwwwwwbk", "kbwpppwbk", "kbwpwpwbk", "kbwpppwbk", "kbwwwwwbk", "kkkkkkkkk"],
  ["p.......p", ".p..k..p.", "..kkkkk..", "..kwwwk..", ".kkwpwkk.", "..kwwwk..", "..kkkkk..", ".p..k..p.", "p.......p"],
  ["kkkkkkkkk", "kbkbkbkbk", "kkkkkkkkk", "kbbbbbbbk", "kbbwbbbbk", "kbbbwwbbk", "kkkkkkkkk", "kbkbkbkbk", "kkkkkkkkk"],
  ["...kkk...", "..kwwwk..", ".kwpbpwk.", "kwpbbbpwk", "kwbbkbbwk", "kwpbbbpwk", ".kwpbpwk.", "..kwwwk..", "...kkk..."],
  [".........", ".kk...kk.", "kppk.kppk", "kpppkpppk", ".kpppppk.", "..kpppk..", "...kpk...", "....k....", "........."],
  ["....p....", ".p..k..p.", "...kpk...", "..kpppk..", "pkpppppkp", "..kpppk..", "...kpk...", ".p..k..p.", "....p...."],
];

const pixelColors: Record<string, string> = { k: "#26291f", b: "#8a9475", w: "#f7f5ee", p: "#dbab90" };
const headline = ["Visual Stories,", "Crafted with Intent."] as const;

function PixelIcon({ pixels = 0 }: { pixels?: number }) {
  return (
    <svg viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true">
      {pixelArt[pixels].flatMap((row, y) => Array.from(row, (color, x) => color === "." ? null :
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={pixelColors[color]} />
      ))}
    </svg>
  );
}

function AnimatedWords({ text, wipe = false }: { text: string; wipe?: boolean }) {
  return <span aria-hidden="true">{text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {wipe && i > 0 ? " " : null}
      <span className={styles.word}>{Array.from(word, (letter, j) => (
        <span key={j} data-hero-letter={wipe ? "" : undefined} style={wipe ? undefined : { "--letter-order": j } as CSSProperties}>{letter}</span>
      ))}</span>
    </Fragment>
  ))}</span>;
}

export function StudioHeroStory() {
  return (
    <div className={styles.story} data-site-hero>
      <section className={`site-shell ${styles.sequence}`} data-story-sequence aria-labelledby="home-title">
        <div className={styles.presentation} data-story-stage>
          <header className={styles.opening} data-story-opening>
            <div className={styles.heroCopy} data-story-copy>
              <p className={styles.brand}>{siteConfig.name}</p>
              <h1 id="home-title" className={styles.headline} data-story-headline data-opening-type aria-label={headline.join(" ")}>
                <KineticText text={headline[0]} letters /><br />
                <em className={styles.accent} data-hero-accent><KineticText text={headline[1]} offset={4} /></em>
              </h1>
              <p className={styles.description}>{siteConfig.description}</p>
              <p className={styles.location}>Based in Bengaluru. Available for assignments across locations.</p>
              <div className={styles.heroActions}>
                <Link className={`studio-button studio-button--gold ${styles.primaryAction}`} href="/work">Explore Our Work</Link>
                <Link className={`studio-button studio-button--outline ${styles.secondaryAction}`} href="/book">Book a Shoot</Link>
              </div>
            </div>
            <div className={styles.icons} data-hero-icons aria-hidden="true">
              {pixelArt.map((_, i) => <span key={i}><PixelIcon pixels={i} /></span>)}
            </div>
            <div className={styles.plane} data-hero-plane aria-hidden="true"><PixelIcon /></div>
            <div className={styles.storyControls}>
              <span aria-hidden="true"><ArrowDown size={15} /> Scroll to explore</span>
              <button type="button" className={styles.introTrigger} data-play-studio-intro aria-haspopup="dialog">Play studio intro</button>
              <a href="#home-services">Skip to services</a>
              <MotionPause />
            </div>
          </header>
          <HeroPhotoSequence />
        </div>
        <div data-story-fan>
          <ImageStreamHero images={photographs.map(([file, alt]) => ({ src: `/media/thumbs/${file}.webp`, alt }))} label="Studio photographs" />
        </div>
        <section className={styles.process} data-story-process aria-labelledby="hero-process-title">
          <h2 id="hero-process-title">From the first <em>conversation</em><br /> to the final <em>frame.</em></h2>
          <p>Portraits, celebrations and stories told through photography and film.</p>
          <Link className={styles.action} href="/gallery">View the gallery</Link>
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
            <AnimatedWords text="For the moments" /><br />
            <em><AnimatedWords text="you feel." /></em>
          </div>
          <figure className={styles.manifestoPhoto} data-story-item>
            <ResponsivePhoto src="/media/thumbs/portraits-in-ivory--flower-close-up.webp" alt="" fill sizes="260px" />
          </figure>
          <div className={styles.manifestoLine} data-story-item>
            <AnimatedWords text="And the stories" /> <em><AnimatedWords text="you keep." /></em>
          </div>
          <figure className={styles.manifestoPhoto} data-story-item>
            <ResponsivePhoto src="/media/studio/in-motion.jpg" alt="" fill sizes="260px" />
          </figure>
          <div className={styles.manifestoEnd} data-story-item>
            <span className={styles.sticker}>Photography</span>
            <span className={styles.sticker}>Cinematography</span>
            <AnimatedWords text="The Visual Kaarigar." />
          </div>
        </div>
        <a className={styles.continue} href="#home-services">What we capture</a>
      </div>
    </section>
  );
}
