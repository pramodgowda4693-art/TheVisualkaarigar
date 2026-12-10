"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { measurementId, recordEvent, startAnalytics } from "@/lib/analytics";

function AnalyticsEvents() {
  const pathname = usePathname();
  useEffect(() => {
    startAnalytics();
    recordEvent("page_view");
    if (/^\/work\/[^/]+$/.test(pathname)) recordEvent("portfolio_view");
    const event = pathname.startsWith("/services/") ? "service_engaged"
      : /^\/blog\/(?!page\/)[^/]+$/.test(pathname) ? "blog_engaged" : null;
    if (!event) return;

    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      clearTimeout(timer);
      if (!document.hidden) timer = setTimeout(() => {
        recordEvent(event);
        document.removeEventListener("visibilitychange", schedule);
      }, 15000);
    };
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href);
      if (url.protocol === "tel:") recordEvent("telephone_click");
      if (url.hostname === "www.instagram.com") recordEvent("instagram_click");
      if (url.origin === location.origin && url.pathname === "/book") recordEvent("booking_click");
    }
    document.addEventListener("click", handleClick, { capture: true, passive: true });
    return () => document.removeEventListener("click", handleClick, true);
  }, []);
  return <Script id="tvk-analytics" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="lazyOnload" />;
}

export function Analytics() {
  return measurementId ? <AnalyticsEvents /> : null;
}
