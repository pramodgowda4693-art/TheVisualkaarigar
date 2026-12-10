"use client";

import { useEffect, useRef } from "react";

export function ArticleProgress() {
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const article = document.getElementById("journal-article");
    const indicator = bar.current;
    if (!article || !indicator) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = article.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -top / Math.max(1, height - innerHeight / 2)));
      indicator.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="journal-progress" aria-hidden="true"><span ref={bar} /></div>;
}
