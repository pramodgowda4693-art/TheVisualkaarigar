"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import styles from "./StudioHeroStory.module.css";

const frames = [
  { project: "open-air-live-set", file: "performers-facing-crowd", alt: "Two vocalists face the audience from an outdoor stage", position: "50% 90%" },
  { project: "portraits-in-ivory", file: "flower-close-up", alt: "A portrait in ivory with pink flowers", position: "50% 21%" },
  { project: "festival-after-dark", file: "dusk-from-the-decks", alt: "The audience and city at dusk, seen from the decks", position: "50% 75%" },
] as const;

const photoSizes = "(max-width: 760px) 92vw, (max-width: 1304px) 46vw, 590px";

export function HeroPhotoSequence() {
  const sequence = useRef<HTMLDivElement>(null);
  const livePhoto = useRef<HTMLAnchorElement>(null);
  const [active, setActive] = useState(0);
  const [loadFrames, setLoadFrames] = useState(false);

  useEffect(() => {
    const element = sequence.current;
    if (!element) return;
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const hover = matchMedia("(hover: hover)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const saveData = connection?.saveData || /^(slow-2g|2g|3g)$/.test(connection?.effectiveType || "");
    let visible = false;
    let current = 0;
    let revision = 0;
    let prepare: number | undefined;
    let timer: number | undefined;

    function schedule() {
      const request = ++revision;
      clearTimeout(prepare);
      clearTimeout(timer);
      if (saveData || !visible || document.hidden || reduced.matches ||
          root.hasAttribute("data-motion-paused") || root.hasAttribute("data-studio-intro")) return;
      prepare = window.setTimeout(() => setLoadFrames(true), 2200);
      timer = window.setTimeout(async () => {
        const next = (current + 1) % frames.length;
        const image = livePhoto.current?.querySelectorAll("img")[next];
        const decoded = image && await image.decode().then(() => true, () => false);
        if (request !== revision) return;
        const interacting = livePhoto.current === document.activeElement || (hover.matches && livePhoto.current?.matches(":hover"));
        if (decoded && !interacting) {
          current = next;
          setActive(current);
        }
        schedule();
      }, 5000);
    }

    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    const preference = new MutationObserver(schedule);
    view.observe(element);
    preference.observe(root, { attributes: true, attributeFilter: ["data-motion-paused", "data-studio-intro"] });
    reduced.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      revision++;
      clearTimeout(prepare);
      clearTimeout(timer);
      preference.disconnect();
      view.disconnect();
      reduced.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  return (
    <div ref={sequence} className={styles.prints}>
      <Link ref={livePhoto} className={styles.print} data-story-card data-story-lead prefetch={false}
        href={`/work/${frames[active].project}`}>
        {frames.map(({ project, file, alt, position }, index) => (index === 0 || loadFrames) && (
          <span key={project} className={styles.frame} data-active={index === active} aria-hidden={index !== active || undefined}
            style={{ "--frame-position": position } as CSSProperties}>
            <ResponsivePhoto src={`/media/projects/${project}/${file}.webp`} alt={alt} fill sizes={photoSizes}
              priority={index === 0} loading="eager" fetchPriority={index === 0 ? "high" : "low"} />
          </span>
        ))}
      </Link>
    </div>
  );
}
