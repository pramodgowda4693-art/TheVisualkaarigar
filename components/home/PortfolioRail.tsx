"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function PortfolioRail({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const id = useId();
  const reducedMotion = useReducedMotion();
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const rail = track.current;
    if (!rail) return;
    const start = rail.scrollLeft < 2;
    const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
    setEdges(previous => previous.start === start && previous.end === end ? previous : { start, end });
  }, []);

  useEffect(() => {
    const rail = track.current;
    if (!rail) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(rail);
    updateEdges();
    return () => observer.disconnect();
  }, [updateEdges]);

  function move(direction: number) {
    const rail = track.current;
    const first = rail?.children[0];
    const second = rail?.children[1];
    if (!rail || !first || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    rail.scrollBy({ left: direction * step, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <motion.div
      initial={reducedMotion ? false : { y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reducedMotion ? 0 : 0.5 }}
    >
      <div className="portfolio-rail-controls">
        <button type="button" className="studio-icon-button" aria-label={`Previous ${label}`} aria-controls={id} aria-disabled={edges.start} onClick={() => { if (!edges.start) move(-1); }}>
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" className="studio-icon-button" aria-label={`Next ${label}`} aria-controls={id} aria-disabled={edges.end} onClick={() => { if (!edges.end) move(1); }}>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="portfolio-rail" id={id} ref={track} onScroll={updateEdges} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
    </motion.div>
  );
}
