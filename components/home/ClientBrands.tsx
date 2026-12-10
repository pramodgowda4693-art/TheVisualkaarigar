"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

const clients = [
  { name: "The Pump House", location: "Whitefield", logo: "pump-house.png", surface: "pump" },
  { name: "Tall Oaks", location: "Bengaluru", logo: "tall-oaks.png", surface: "tall" },
  { name: "Singapore Street", logo: "singapore-street.jpg", surface: "singapore" },
  { name: "EVO", location: "Jayanagar", logo: "evo-jayanagar.jpg", surface: "evo" },
  { name: "Kling Brewery", location: "Church Street", logo: "kling-brewery.png", surface: "kling" },
];

export function ClientBrands() {
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = viewport.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="studio-section site-shell client-brands" aria-labelledby="client-brands-title">
      <div className="section-heading">
        <h2 className="studio-title" id="client-brands-title">Brands we’ve <em>worked with.</em></h2>
        <button
          type="button"
          className="studio-icon-button client-brand-toggle"
          aria-label={paused ? "Play logo animation" : "Pause logo animation"}
          onClick={() => setPaused(value => !value)}
        >
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      </div>
      <div ref={viewport} className="client-brand-viewport" data-paused={paused || !visible} tabIndex={0} role="region" aria-label="Client logos">
        <div className="client-brand-track">
          {[false, true].map(duplicate => (
            <ul className="client-brand-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {clients.map(({ name, location, logo, surface }) => (
                <li key={name}>
                  <figure>
                    <div className="client-brand-mark" data-brand={surface}>
                      <Image src={`/media/clients/${logo}`} alt="" fill sizes="(max-width: 599px) 150px, 24vw" />
                    </div>
                    <figcaption>{name}{location && <span>{location}</span>}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
