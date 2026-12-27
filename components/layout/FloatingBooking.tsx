"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function FloatingBooking() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  const allowed = !/^\/(?:book|contact|thank-you|privacy|terms|gallery)(?:\/|$)/.test(pathname);

  useEffect(() => {
    if (!allowed) return;
    const opening = document.querySelector("[data-story-stage] a[href='/book'], .editorial-masthead, .journal-article-heading");
    if (!opening) return;
    const blocked = new Set<Element>();
    const covered = new Set<Element>();
    let pastOpening = false;

    function update() {
      setShown(pastOpening && !blocked.size && !covered.size);
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === opening) pastOpening = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        else if (entry.isIntersecting) blocked.add(entry.target);
        else blocked.delete(entry.target);
      }
      update();
    });
    observer.observe(opening);
    document.querySelectorAll("#site-footer, .enquiry-form, main a[href^='/book']")
      .forEach(element => observer.observe(element));
    // Don't cover a photograph or actionable element in the lower right.
    let corner: IntersectionObserver;
    function watchCorner() {
      corner?.disconnect();
      covered.clear();
      const top = Math.max(0, window.innerHeight - 78);
      const left = Math.max(0, document.documentElement.clientWidth - 216);
      corner = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) covered.add(entry.target);
          else covered.delete(entry.target);
        }
        update();
      }, { rootMargin: `-${top}px 0px 0px -${left}px` });
      document.querySelectorAll("main a, main button, main summary, main figure, main .work-category-photo")
        .forEach(element => corner.observe(element));
    }
    watchCorner();
    window.addEventListener("resize", watchCorner);
    return () => {
      window.removeEventListener("resize", watchCorner);
      corner.disconnect();
      observer.disconnect();
      setShown(false);
    };
  }, [allowed, pathname]);

  return allowed && (
    <Link href="/book" className="studio-floating-booking" data-shown={shown} tabIndex={shown ? undefined : -1}
      aria-hidden={!shown || undefined}>
      Book a Shoot <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
