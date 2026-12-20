export type MotionRuntime = {
  enter: (pathname: string) => void;
  destroy: () => void;
};

export function createMotionRuntime(bar: HTMLElement): MotionRuntime {
  const main = document.querySelector<HTMLElement>("#main-content")!;
  const root = document.documentElement;
  const visibleHeadings = new Set<HTMLElement>();
  let frame = 0;
  let pathname = "";

  const reveals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const heading = entry.target as HTMLElement;
      visibleHeadings.add(heading);
      heading.dataset.textReveal = "";
      reveals.unobserve(heading);
    }
  }, { threshold: .15 });

  function scheduleProgress() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const distance = Math.max(1, root.scrollHeight - innerHeight);
      const progress = Math.max(0, Math.min(1, scrollY / distance));
      bar.style.transform = `scaleX(${progress})`;
    });
  }

  function clearReveals() {
    reveals.disconnect();
    visibleHeadings.forEach(heading => delete heading.dataset.textReveal);
    visibleHeadings.clear();
  }

  const sizes = new ResizeObserver(scheduleProgress);
  sizes.observe(main);
  window.addEventListener("scroll", scheduleProgress, { passive: true });
  window.addEventListener("resize", scheduleProgress);

  return {
    enter(nextPath) {
      if (nextPath === pathname) return;
      pathname = nextPath;
      clearReveals();
      main.querySelectorAll<HTMLElement>("h1.studio-title, h2.studio-title")
        .forEach(heading => {
          if (heading.getBoundingClientRect().top > innerHeight) reveals.observe(heading);
        });
      scheduleProgress();
    },
    destroy() {
      clearReveals();
      sizes.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
      bar.style.removeProperty("transform");
    },
  };
}
