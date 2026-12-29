"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";

export function FloatingBooking() {
  const pathname = usePathname();
  const button = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = button.current;
    const ribbon = document.querySelector(".specialties");
    const filters = document.querySelector("#selected-work .section-heading");
    if (!link || !ribbon || !filters) return;

    // Keep the call link just above the service ribbon while it crosses
    // the button's usual position. Never cover a filter or service link.
    let tick = 0;
    const place = () => {
      tick = 0;
      if (window.innerWidth <= 940) return;
      const edge = ribbon.getBoundingClientRect().top;
      const bottom = link.offsetTop + link.offsetHeight;
      const overlaps = filters.getBoundingClientRect().bottom > link.offsetTop - 8;
      const lift = overlaps ? Math.max(0, bottom - edge + 14) : 0;
      link.style.setProperty("--lift", `${lift}px`);
    };
    const schedule = () => { if (!tick) tick = requestAnimationFrame(place); };
    const size = new ResizeObserver(schedule);
    size.observe(filters);
    size.observe(link);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    place();
    return () => {
      size.disconnect();
      cancelAnimationFrame(tick);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, [pathname]);

  if (/^\/(?:book|contact|thank-you|privacy|terms)(?:\/|$)/.test(pathname)) return null;

  return (
    <Link ref={button} href="/book?call=1#enquiry" className="studio-floating-booking">
      <CalendarCheck size={18} aria-hidden="true" />
      Book a call
    </Link>
  );
}
