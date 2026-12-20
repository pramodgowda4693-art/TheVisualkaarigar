"use client";

import { useEffect, useRef } from "react";

export function FooterFilm({ video, poster }: { video: string; poster: string }) {
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = film.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let visible = false;
    const update = () => {
      if (!visible || document.hidden || motion.matches || root.hasAttribute("data-motion-paused")) {
        element.pause();
        return;
      }
      if (!element.hasAttribute("src")) element.src = video;
      void element.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const posterObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.poster = poster;
      posterObserver.disconnect();
    }, { rootMargin: "250px" });
    const media = element.parentElement;
    if (!media) return;
    const preference = new MutationObserver(update);
    preference.observe(root, { attributes: true, attributeFilter: ["data-motion-paused"] });
    observer.observe(media);
    posterObserver.observe(media);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      posterObserver.disconnect();
      preference.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      element.pause();
    };
  }, [poster, video]);

  return (
    <div className="footer-media" aria-hidden="true">
      <video ref={film} className="footer-bg" muted loop playsInline preload="none" width={1920} height={1080} tabIndex={-1} />
    </div>
  );
}
