"use client";

import { useEffect } from "react";
import { Aperture, AudioLines, Camera, Clapperboard, Film, Focus, Headphones, MicVocal, Music2, Sparkles, Video } from "lucide-react";

const icons = [Music2, Clapperboard, Aperture, Camera, Sparkles, Film, MicVocal, Focus, Video, AudioLines, Headphones];
const subjects = [
  ".photo-wall .case-photo", ".studio-photo-essay__grid .case-photo", ".project-card",
  ".studio-documentary-image", ".home-enquiry-photo", ".process-grid > li", ".section-heading h2",
  ".home-service-index .work-category-copy", ".journal-card",
].join(", ");

export function StudioAtmosphere() {
  useEffect(() => {
    const main = document.getElementById("main-content");
    if (!main || !("IntersectionObserver" in window)) return;

    // Observe additions too, so filtering, pagination and client navigation use the same entrance.
    const observer = new IntersectionObserver(entries => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        observer.unobserve(target);
        target.style.setProperty("--stagger", Math.min(order++, 6) * 62 + "ms");
        target.setAttribute("data-revealed", "");
      }
    });
    function watch(node: Element) {
      if (!node.hasAttribute("data-revealed")) observer.observe(node);
    }
    function scan(node: Element) {
      if (node.matches(subjects)) watch(node);
      node.querySelectorAll(subjects).forEach(watch);
    }
    scan(main);
    const additions = new MutationObserver(records => {
      for (const record of records) {
        for (const node of Array.from(record.addedNodes)) if (node instanceof Element) scan(node);
        for (const node of Array.from(record.removedNodes)) {
          if (!(node instanceof Element)) continue;
          observer.unobserve(node);
          node.querySelectorAll(subjects).forEach(item => observer.unobserve(item));
        }
      }
    });
    additions.observe(main, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      additions.disconnect();
    };
  }, []);

  return (
    <div className="studio-backdrop" aria-hidden="true">
      {icons.map((Icon, i) => <Icon key={i} strokeWidth={1.25} />)}
    </div>
  );
}
