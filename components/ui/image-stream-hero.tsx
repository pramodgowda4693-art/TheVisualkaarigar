"use client";

import { useEffect, useId, useMemo, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import styles from "./image-stream-hero.module.css";

export type CorridorPath = {
  perspective?: number;
  cardWidth?: number;
  cardHeight?: number;
  cardRadius?: number;
  birthHeight?: number;
  exitHeight?: number;
  railBirth?: number;
  railExit?: number;
  fan?: number;
  turnBirth?: number;
  turnExit?: number;
  stops?: number;
};

const defaultPath: Required<CorridorPath> = {
  perspective: 30,
  cardWidth: 18,
  cardHeight: 25,
  cardRadius: 0.4,
  birthHeight: 2.6,
  exitHeight: 46,
  railBirth: -11,
  railExit: 44,
  fan: 3.3,
  turnBirth: 6,
  turnExit: 28,
  stops: 24,
};

function keyframes(direction: 1 | -1, name: string, path: Required<CorridorPath>) {
  const steps = Array.from({ length: path.stops + 1 }, (_, index) => {
    const progress = index / path.stops;
    // Geometric size keeps the photographs overlapping as they approach the viewer.
    const scale = path.birthHeight / path.cardHeight * (path.exitHeight / path.birthHeight) ** progress;
    const depth = path.perspective * (1 - 1 / scale);
    const rail = path.railExit - (path.railExit - path.railBirth) * (1 - progress) ** path.fan;
    const turn = path.turnBirth + (path.turnExit - path.turnBirth) * progress;
    return `${(progress * 100).toFixed(2)}%{transform:translate3d(${(direction * rail).toFixed(2)}cqw,0,${depth.toFixed(2)}cqw) rotateY(${(-direction * turn).toFixed(2)}deg)}`;
  });
  return `@keyframes ${name}{${steps.join("")}}`;
}

export type StreamImage = { src: string; alt?: string };

export type ImageStreamHeroProps = ComponentPropsWithoutRef<"div"> & {
  images: readonly StreamImage[];
  cards?: number;
  speed?: number;
  axis?: number;
  path?: CorridorPath;
};

export function ImageStreamHero({
  images,
  cards = 9,
  speed = 18,
  axis = 55,
  path,
  children,
  className,
  style,
  ...props
}: ImageStreamHeroProps) {
  const stream = useRef<HTMLDivElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const geometry = useMemo(() => ({ ...defaultPath, ...path }), [path]);

  const right = `ish-right-${id}`;
  const left = `ish-left-${id}`;
  const rules = useMemo(
    () => keyframes(1, right, geometry) + keyframes(-1, left, geometry),
    [geometry, left, right],
  );

  useEffect(() => {
    const element = stream.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      {...props}
      ref={stream}
      className={className ? `${styles.stream} ${className}` : styles.stream}
      style={{ ...style, "--image-stream-duration": `${speed}s` } as CSSProperties}
      data-playing={visible && !paused}
    >
      <style>{rules}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ perspective: `${geometry.perspective}cqw`, perspectiveOrigin: `50% ${axis}%` }}
      >
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {[right, left].map(name =>
            Array.from({ length: cards }, (_, index) => {
              const photo = images[index % images.length];
              if (!photo) return null;

              return (
                <div
                  key={`${name}-${index}`}
                  className={styles.card}
                  style={{
                    left: "50%",
                    top: `${axis}%`,
                    width: `${geometry.cardWidth}cqw`,
                    height: `${geometry.cardHeight}cqw`,
                    marginLeft: `${-geometry.cardWidth / 2}cqw`,
                    marginTop: `${-geometry.cardHeight / 2}cqw`,
                    borderRadius: `${geometry.cardRadius}cqw`,
                    animationName: name,
                    // Negative delays fill both rails before the first animation frame.
                    animationDelay: `${-(index * speed) / cards}s`,
                  }}
                >
                  <Image src={photo.src} alt={photo.alt ?? ""} fill sizes="(max-width: 699px) 35vw, 440px" draggable={false} />
                </div>
              );
            }),
          )}
        </div>
      </div>
      {children}
      <button
        type="button"
        className={`studio-icon-button ${styles.toggle}`}
        aria-label={paused ? "Play photo stream" : "Pause photo stream"}
        onClick={() => setPaused(value => !value)}
      >
        {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
      </button>
    </div>
  );
}
