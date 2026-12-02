"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/content/site";
import { animateStudioHero } from "./animateStudioHero";
import styles from "./StudioHeroStory.module.css";

const photographs = [
  ["family-ceremony--garland-portrait", "A portrait wearing a garland at a family ceremony"],
  ["the-yellow-diary-live--spotlit-guitarist", "A guitarist playing under a bright spotlight"],
  ["portraits-in-ivory--portrait-on-stone-steps", "A portrait in an ivory sari on stone steps"],
  ["outdoor-couple-portraits--portrait-through-greenery", "A couple touch foreheads among soft foreground greenery"],
  ["live-music-in-colour--magenta-vocals", "A vocalist under magenta stage lighting"],
  ["celebration-in-song--dancing-together", "Guests dancing together at a celebration"],
  ["family-portraits--family-with-baby", "A family holding their baby"],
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
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    return animateStudioHero(root.current);
  }, []);

  return (
    <div ref={root} className={styles.story} data-site-hero>
      <section className={styles.sequence} data-story-sequence aria-labelledby="home-title">
        <header className={styles.opening} data-story-opening>
          <div className={styles.heroCopy}>
            <p className={styles.brand}>{siteConfig.name}</p>
            <h1 id="home-title" className={styles.headline} data-story-headline aria-label={headline.join(" ")}>
              <AnimatedWords text={headline[0]} wipe /><br />
              <em className={styles.accent}><AnimatedWords text={headline[1]} wipe /></em>
            </h1>
            <p className={styles.description}>{siteConfig.description}</p>
            <p className={styles.location}>Based in Bengaluru. Available for assignments across locations.</p>
            <div className={styles.heroActions}>
              <Link className="studio-button studio-button--gold" href="/work">Explore Our Work</Link>
              <Link className="studio-button studio-button--outline" href="/book">Book a Shoot</Link>
            </div>
          </div>
          <div className={styles.icons} data-hero-icons aria-hidden="true">
            {pixelArt.map((_, i) => <span key={i}><PixelIcon pixels={i} /></span>)}
          </div>
          <div className={styles.plane} data-hero-plane aria-hidden="true"><PixelIcon /></div>
          <div className={styles.storyControls}>
            <span aria-hidden="true"><ArrowDown size={15} /> Scroll to explore</span>
            <a href="#home-services">Skip to services</a>
          </div>
        </header>

        <div className={styles.stage} data-story-stage>
          <div className={styles.cards} aria-hidden="true">
            {photographs.map(([file, alt], i) => (
              <figure className={styles.card} data-story-card key={file} style={{ "--fan-slot": i - 2.5 } as CSSProperties}>
                <Image src={`/media/thumbs/${file}.webp`} alt={alt} fill sizes="(max-width: 819px) 30vw, 220px" priority={i === 2 || i === 3} loading={i === 2 || i === 3 ? undefined : "lazy"} />
              </figure>
            ))}
          </div>
          <section className={styles.process} data-story-process aria-labelledby="hero-process-title">
            <h2 id="hero-process-title">From the first <em>conversation</em><br /> to the final <em>frame.</em></h2>
            <p>Portraits, celebrations and stories told through photography and film.</p>
            <Link className={styles.action} href="/gallery">View the gallery</Link>
          </section>
          <section className={styles.lens} data-story-lens aria-labelledby="hero-lens-title">
            <div className={styles.lensImage} data-story-lens-image>
              <Image src="/media/studio/cinema-lens.jpg" alt="" fill sizes="100vw" />
            </div>
            <div className={styles.lensCopy} data-story-lens-copy>
              <h2 id="hero-lens-title">Behind <em>the lens.</em></h2>
              <p>Good light. Honest moments.<br />A considered eye.</p>
            </div>
            <div className={styles.blackout} data-story-blackout aria-hidden="true" />
          </section>
        </div>
      </section>

      <section className={styles.manifesto} data-story-manifesto aria-labelledby="hero-manifesto-title">
        <div className={styles.manifestoStage}>
          <h2 id="hero-manifesto-title" className="sr-only">For the moments you feel and the stories you keep.</h2>
          <div className={styles.track} data-story-track aria-hidden="true">
            <div className={styles.manifestoIntro} data-story-item>
              <span className={styles.sticker}>Bengaluru, India</span>
              <AnimatedWords text="For the moments" /><br />
              <em><AnimatedWords text="you feel." /></em>
            </div>
            <figure className={styles.manifestoPhoto} data-story-item>
              <Image src="/media/thumbs/portraits-in-ivory--flower-close-up.webp" alt="" fill sizes="260px" />
            </figure>
            <div className={styles.manifestoLine} data-story-item>
              <AnimatedWords text="And the stories" /> <em><AnimatedWords text="you keep." /></em>
            </div>
            <figure className={styles.manifestoPhoto} data-story-item>
              <Image src="/media/studio/in-motion.jpg" alt="" fill sizes="260px" />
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
    </div>
  );
}
