"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Marquee({ label, variant, primary, repeat }: {
  label: string;
  variant: "photos" | "logos" | "services";
  primary: ReactNode;
  repeat: ReactNode;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const element = viewport.current;
    const track = group.current;
    if (!element || !track) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-on-screen", entry.isIntersecting);
    });
    const sizes = new ResizeObserver(() => {
      const rate = variant === "photos" ? 22 : variant === "logos" ? 16 : 26;
      element.style.setProperty("--marquee-duration", `${track.offsetWidth / rate}s`);
    });
    observer.observe(element);
    sizes.observe(track);
    return () => {
      observer.disconnect();
      sizes.disconnect();
    };
  }, [variant]);

  return (
    <div ref={viewport} className="studio-marquee" data-marquee={variant} tabIndex={0} role="region" aria-label={label}>
      <div className="studio-marquee-track">
        <ul ref={group} className="studio-marquee-group">{primary}</ul>
        <ul className="studio-marquee-group" aria-hidden="true" onMouseDown={event => {
          if (event.target instanceof Element && event.target.closest("a")) event.preventDefault();
        }}>{repeat}</ul>
      </div>
    </div>
  );
}
