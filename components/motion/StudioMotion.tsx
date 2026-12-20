"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { MotionRuntime } from "./runtime";

export function StudioMotion() {
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);
  const runtime = useRef<MotionRuntime | null>(null);
  const currentPath = useRef(pathname);

  useEffect(() => {
    if (!progress.current) return;
    const bar = progress.current;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let revision = 0;

    function configure() {
      const request = ++revision;
      runtime.current?.destroy();
      runtime.current = null;
      if (preference.matches) return;

      function load() {
        void import("./runtime").then(({ createMotionRuntime }) => {
          if (request !== revision) return;
          runtime.current = createMotionRuntime(bar);
          runtime.current.enter(currentPath.current);
        }).catch(error => console.error("TVK motion could not start", error));
      }

      load();
    }

    preference.addEventListener("change", configure);
    configure();
    return () => {
      revision++;
      preference.removeEventListener("change", configure);
      runtime.current?.destroy();
      runtime.current = null;
    };
  }, []);

  useEffect(() => {
    currentPath.current = pathname;
    runtime.current?.enter(pathname);
  }, [pathname]);

  return <div className="studio-scroll-progress" ref={progress} aria-hidden="true" />;
}
