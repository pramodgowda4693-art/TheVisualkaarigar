"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import styles from "./StudioHeroStory.module.css";

const frames = [
  { src: "/media/projects/the-yellow-diary-live/smoke-and-spotlight.webp", alt: "A vocalist in silhouette against illuminated stage haze", position: "51% 47%" },
  { src: "/media/projects/portraits-in-ivory/portrait-in-motion.webp", alt: "A woman lifts her arm as gold-edged fabric moves around her", position: "50% 25%" },
  { src: "/media/projects/celebration-in-song/dance-floor.webp", alt: "A guest smiles while dancing in a warmly lit room", position: "50% 43%" },
] as const;

export function HeroPhotoSequence() {
  const sequence = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [loadFrames, setLoadFrames] = useState(false);

  useEffect(() => {
    const element = sequence.current;
    if (!element) return;
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || /^(slow-2g|2g|3g)$/.test(connection?.effectiveType || "")) return;
    let visible = false;
    let current = 0;
    let revision = 0;
    let prepare: number | undefined;
    let timer: number | undefined;

    function schedule() {
      const request = ++revision;
      clearTimeout(prepare);
      clearTimeout(timer);
      if (!visible || document.hidden || reduced.matches ||
          root.hasAttribute("data-motion-paused") || root.hasAttribute("data-studio-intro")) return;
      prepare = window.setTimeout(() => setLoadFrames(true), 2200);
      timer = window.setTimeout(async () => {
        const next = (current + 1) % frames.length;
        const image = element?.querySelectorAll("img")[next];
        const decoded = image && await image.decode().then(() => true, () => false);
        if (request !== revision) return;
        if (decoded) {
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
    <figure ref={sequence} className={styles.feature} data-story-card data-story-lead>
      {frames.map(({ src, alt, position }, index) => (index === 0 || loadFrames) && (
        <div key={src} className={styles.frame} data-active={index === active} aria-hidden={index !== active || undefined}
          style={{ "--frame-position": position } as CSSProperties}>
          <ResponsivePhoto src={src} alt={alt} fill sizes="(max-width: 760px) calc(100vw - 36px), (max-width: 1336px) 49vw, 670px"
            priority={index === 0} loading="eager" fetchPriority={index === 0 ? "high" : "low"} />
        </div>
      ))}
    </figure>
  );
}
