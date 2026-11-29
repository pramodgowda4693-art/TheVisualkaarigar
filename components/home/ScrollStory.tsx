"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const photographs = [
  { src: "/media/projects/portraits-in-ivory/flower-close-up.webp", alt: "A portrait with pink flowers" },
  { src: "/media/projects/the-yellow-diary-live/spotlit-guitarist.webp", alt: "A vocalist in the spotlight" },
  { src: "/media/projects/outdoor-couple-portraits/walking-together.webp", alt: "A couple walking hand in hand outdoors" },
  { src: "/media/projects/family-portraits/family-with-baby.webp", alt: "A family holding their baby" },
  { src: "/media/projects/celebration-in-song/dancing-together.webp", alt: "Guests smiling together at a celebration" },
];
type PhotoPose = { x: number; y: number; rotation: number; scale: number; opacity: number };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function ScrollStory() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const query = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let dispose = () => {};
    const setup = () => {
      dispose();
      root.removeAttribute("data-animated");
      root.querySelectorAll<HTMLElement>("[data-photo], .scroll-story__copy").forEach(el => el.removeAttribute("style"));
      if (!query.matches) return;
      root.dataset.animated = "true";
      const stage = root.querySelector<HTMLElement>(".scroll-story__stage")!;
      const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-photo]"));
      const copy = root.querySelector<HTMLElement>(".scroll-story__copy")!;
      let frame = 0, lastTime = 0, current = 0, target = 0;
      const paint = (time: number) => {
        const dt = Math.min(64, lastTime ? time - lastTime : 16.67);
        lastTime = time;
        const w = root.clientWidth, h = stage.clientHeight;
        const compact = w < 900 || h < 560;
        current += (target - current) * (1 - Math.pow(compact ? .65 : .78, dt / 16.67));
        const cardW = compact ? Math.min(152, w * .195, h * .23) : Math.min(205, w * .155);
        const cardH = cardW * 1.35;
        const cardY = h * (compact ? .72 : .57);
        const radius = w * .9;
        const step = 2 * Math.asin(Math.min(1, (cardW + 28) / (2 * radius)));
        const expansion = clamp((current - .75) / .23);
        const phases = [0, .25, .45, .68, 1];
        let phase = phases.findIndex((p, i) => i < phases.length - 1 && current >= p && current <= phases[i + 1]);
        phase = Math.max(0, Math.min(3, phase));
        const t = clamp((current - phases[phase]) / (phases[phase + 1] - phases[phase]));
        cards.forEach((card, i) => {
          const offset = i - 2;
          const theta = offset * step;
          const poses: PhotoPose[] = [
            { x: radius * Math.sin(theta), y: radius * (1 - Math.cos(theta)), rotation: offset * 5, scale: 1, opacity: 1 },
            { x: offset * cardW * 1.16, y: Math.abs(offset) % 2 ? 45 : -20, rotation: offset * -3, scale: .93, opacity: 1 },
            { x: offset * 12, y: Math.abs(offset) * 9, rotation: offset * 7, scale: 1, opacity: 1 },
            { x: radius * Math.sin(theta - .08), y: radius * (1 - Math.cos(theta - .08)), rotation: offset * 6 - 4, scale: 1, opacity: 1 },
            { x: 0, y: 0, rotation: 0, scale: 1, opacity: i === 2 ? 1 : 0 },
          ];
          const a = poses[phase], b = poses[phase + 1];
          const x = mix(a.x, b.x, t), y = mix(a.y, b.y, t);
          card.style.width = `${i === 2 ? mix(cardW, w, expansion) : cardW}px`;
          card.style.height = `${i === 2 ? mix(cardH, h, expansion) : cardH}px`;
          card.style.top = `${mix(cardY, h * .5, expansion)}px`;
          card.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${mix(a.rotation, b.rotation, t)}deg) scale(${mix(a.scale, b.scale, t)})`;
          card.style.opacity = `${mix(a.opacity, b.opacity, t)}`;
          card.style.zIndex = i === 2 ? "8" : `${5 - Math.abs(offset)}`;
        });
        copy.style.opacity = `${1 - clamp(expansion * 3)}`;
        if (Math.abs(target - current) > .0001) frame = requestAnimationFrame(paint);
        else { frame = 0; lastTime = 0; }
      };
      const update = () => {
        const rect = root.getBoundingClientRect();
        target = clamp(-rect.top / Math.max(1, root.offsetHeight - stage.clientHeight));
        if (!frame) frame = requestAnimationFrame(paint);
      };
      const sizeObserver = new ResizeObserver(update);
      sizeObserver.observe(stage);
      current = clamp(-root.getBoundingClientRect().top / Math.max(1, root.offsetHeight - stage.clientHeight));
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();
      dispose = () => {
        cancelAnimationFrame(frame);
        sizeObserver.disconnect();
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
      };
    };
    setup(); query.addEventListener("change", setup);
    return () => { dispose(); query.removeEventListener("change", setup); };
  }, []);
  return <section className="scroll-story" ref={section} aria-labelledby="manifesto-title"><div className="scroll-story__stage">
    <div className="scroll-story__copy"><p className="studio-kicker">The art of seeing</p><h2 id="manifesto-title">More than a photograph.<br /><em>A way to feel it again.</em></h2><p>Emotion. Identity. Atmosphere. Stories worth preserving.</p></div>
    <div className="scroll-story__photos">{photographs.map((photo, i) => <div key={photo.src} data-photo={i}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 899px) 50vw, 25vw" /></div>)}</div>
  </div></section>;
}
