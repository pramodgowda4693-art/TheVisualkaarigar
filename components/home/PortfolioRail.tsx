"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function PortfolioRail({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const id = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const rail = track.current;
    if (!rail) return;
    if (rail.dataset.boardIndex !== undefined) {
      const index = Number(rail.dataset.boardIndex);
      const end = rail.children.length - 1;
      wrapper.current?.style.setProperty("--rail-progress", String(index / Math.max(1, end)));
      setEdges(previous => previous.start === (index === 0) && previous.end === (index === end)
        ? previous : { start: index === 0, end: index === end });
      return;
    }
    const start = rail.scrollLeft < 2;
    const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
    const distance = Math.max(1, rail.scrollWidth - rail.clientWidth);
    wrapper.current?.style.setProperty("--rail-progress", String(rail.scrollLeft / distance));
    setEdges(previous => previous.start === start && previous.end === end ? previous : { start, end });
  }, []);

  useEffect(() => {
    const rail = track.current;
    if (!rail) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(rail);
    rail.addEventListener("boardchange", updateEdges);
    updateEdges();
    return () => {
      observer.disconnect();
      rail.removeEventListener("boardchange", updateEdges);
    };
  }, [updateEdges]);

  function move(direction: number) {
    const rail = track.current;
    if (rail?.dataset.boardIndex !== undefined) {
      rail.dispatchEvent(new CustomEvent("boardmove", { detail: direction }));
      return;
    }
    const first = rail?.children[0];
    const second = rail?.children[1];
    if (!rail || !first || !second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: direction * step, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <div ref={wrapper} data-motion-rail>
      <div className="studio-rail-progress" aria-hidden="true" />
      <div className="portfolio-rail-controls">
        <button type="button" className="studio-icon-button" aria-label={`Previous ${label}`} aria-controls={id} aria-disabled={edges.start} onClick={() => { if (!edges.start) move(-1); }}>
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" className="studio-icon-button" aria-label={`Next ${label}`} aria-controls={id} aria-disabled={edges.end} onClick={() => { if (!edges.end) move(1); }}>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div data-board-layout>
        <div data-board-frame aria-hidden="true" />
        <div className="portfolio-rail" id={id} ref={track} onScroll={updateEdges} role="region" aria-label={label} tabIndex={0}>
          {children}
        </div>
      </div>
    </div>
  );
}
