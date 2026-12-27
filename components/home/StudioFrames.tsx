"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import { StudioIntro } from "@/components/layout/StudioIntro";
import { studioMedia } from "@/content/visuals";

const frames = [
  {
    src: "/media/projects/the-yellow-diary-live/spotlit-guitarist.webp",
    alt: "A vocalist photographed from below beneath bright white spotlights",
    position: "50% 46%", label: "Live music", href: "/work/the-yellow-diary-live",
  },
  {
    src: "/media/studio/in-motion.jpg",
    alt: "A dancer in a red dress moving through a room lit by a tall window",
    position: "78% 50%", label: "Movement", href: "/services/cinematography",
  },
  {
    src: "/media/projects/festival-after-dark/pyrotechnics-and-crowd.webp",
    alt: "Silhouetted hands rise in front of flame effects at the stage",
    position: "50% 56%", label: "Events", href: "/work/festival-after-dark",
  },
  { ...studioMedia.crew, position: "50% 50%", label: "Behind the lens", href: "/about" },
];

export function StudioFrames({ children, actions }: { children: ReactNode; actions: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const stage = useRef<HTMLElement>(null);
  const start = useRef<{ x: number; y: number }>();
  const frame = frames[index];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let onscreen = false;
    const update = () => setVisible(onscreen && !document.hidden && !media.matches &&
      !root.hasAttribute("data-motion-paused") && !document.querySelector("dialog[open]"));
    const view = new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting;
      update();
    }, { threshold: .3 });
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["data-motion-paused"] });
    document.querySelectorAll("dialog").forEach(el => observer.observe(el, { attributes: true, attributeFilter: ["open"] }));
    view.observe(stage.current!);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      view.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!visible || paused || hovered) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % frames.length), 6000);
    return () => window.clearInterval(timer);
  }, [visible, paused, hovered]);

  function step(delta: number) {
    setPaused(true);
    setIndex(current => (current + frames.length + delta) % frames.length);
  }

  return (
    <section className="site-shell studio-hero" data-site-hero data-story-stage aria-labelledby="home-title">
      <header>
        {children}
        <div className="frame-topic">
          <span>In focus</span>
          <Link href={frame.href} onFocus={() => setPaused(true)}>
            <strong key={index}>{frame.label}</strong>
          </Link>
        </div>
      </header>
      <figure className="hero-photo" ref={stage} aria-label="Studio highlights" aria-roledescription="carousel"
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        onKeyDown={event => {
          if (event.target instanceof Element && event.target.closest("dialog")) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onTouchStart={event => {
          if (event.target instanceof Element && event.target.closest("button,dialog")) return;
          const touch = event.touches[0];
          start.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={event => {
          if (!start.current) return;
          const dx = event.changedTouches[0].clientX - start.current.x;
          const dy = event.changedTouches[0].clientY - start.current.y;
          start.current = undefined;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
        }} onTouchCancel={() => { start.current = undefined; }}>
        {frames.map((item, i) => (
          <ResponsivePhoto key={item.src} src={item.src} alt={item.alt} aria-hidden={index !== i}
            style={{ objectPosition: item.position }} priority={i === 0} fetchPriority={i ? "low" : "high"}
            fill sizes="(max-width: 760px) 94vw, (max-width: 1280px) 47vw, 600px" />
        ))}
        <span className="frame-marks" aria-hidden="true" />
        <StudioIntro />
        <div className="frame-controls">
          <button onClick={() => step(-1)} aria-label="Previous highlight"><ArrowLeft size={18} /></button>
          <button className="frame-play" onClick={() => setPaused(p => !p)}
            aria-label={paused ? "Resume highlights" : "Pause highlights"}>
            {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
          </button>
          <button onClick={() => step(1)} aria-label="Next highlight"><ArrowRight size={18} /></button>
        </div>
        <figcaption className="sr-only" aria-live={paused ? "polite" : "off"}>
          {frame.label}, {index + 1} of {frames.length}
        </figcaption>
      </figure>
      {actions}
    </section>
  );
}
