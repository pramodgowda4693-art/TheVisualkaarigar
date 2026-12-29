// Run before the first paint, independently of hydration. With JS disabled
// the page is visible immediately and the animation is never requested.
const preload = `
(() => {
  const root = document.documentElement;
  if (location.pathname !== "/" || location.hash || root.hasAttribute("data-motion-paused")) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;
  try {
    if (sessionStorage.getItem("tvk-intro")) return;
    sessionStorage.setItem("tvk-intro", "1");
  } catch {}

  const film = document.querySelector("#tvk-preloader video");
  const skip = ["pointerdown", "keydown", "wheel", "pagehide"];
  let timer;
  function close() {
    clearTimeout(timer);
    film.onplaying = film.onended = film.onerror = null;
    film.pause();
    film.removeAttribute("src");
    film.load();
    skip.forEach(event => window.removeEventListener(event, close, true));
    reduced.removeEventListener("change", close);
    delete root.dataset.tvkIntro;
  }
  function reveal() {
    clearTimeout(timer);
    root.dataset.tvkIntro = "leaving";
    timer = setTimeout(close, 350);
  }
  skip.forEach(event => window.addEventListener(event, close, { capture: true, passive: true }));
  reduced.addEventListener("change", close);
  root.dataset.tvkIntro = "loading";
  timer = setTimeout(close, 3500);
  film.onerror = close;
  film.onplaying = () => {
    clearTimeout(timer);
    root.dataset.tvkIntro = "playing";
    timer = setTimeout(close, 6000);
  };
  film.onended = reveal;
  film.muted = true;
  film.src = "/media/tvk-builder-focus.mp4";
  film.play().catch(close);
})();
`;

export function HomePreloader() {
  return (
    <>
      <div id="tvk-preloader" aria-hidden="true">
        <video muted playsInline preload="none" width={720} height={520} suppressHydrationWarning />
      </div>
      <script dangerouslySetInnerHTML={{ __html: preload }} />
    </>
  );
}
