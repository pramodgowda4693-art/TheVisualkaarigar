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
    const opening = document.querySelector("[data-story-stage], .editorial-masthead, .journal-article-heading");
    if (!opening) return;
    const blocked = new Set<Element>();
    let pastOpening = false;

    function update() {
      setShown(pastOpening && blocked.size === 0);
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === opening) pastOpening = entry.boundingClientRect.bottom <= 0;
        else if (entry.isIntersecting) blocked.add(entry.target);
        else blocked.delete(entry.target);
      }
      update();
    }, { rootMargin: "0px 0px 56px 0px" });
    observer.observe(opening);
    document.querySelectorAll("#site-footer, #portfolio, .home-enquiry, .enquiry-form, .gallery-preview, .studio-photo-essay, .selected-grid")
      .forEach(element => observer.observe(element));
    return () => {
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
