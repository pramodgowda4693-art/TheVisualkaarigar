const videoUrl = "/media/studio-intro-web.mp4";
const posterUrl = "/media/studio-intro-poster.webp";
// The authored shot reaches black on frame 140 at 24 fps.
const blackFrameTime = 5.833;

const prepareIntro = `(() => {
  const root = document.documentElement;
  const isHome = location.pathname === "/" || location.pathname === "/index.html";
  if (isHome && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    root.setAttribute("data-studio-intro-pending", "");
  }
})();`;

// Start from the initial HTML before the homepage is painted or hydrated.
const startIntro = `(() => {
  const root = document.documentElement;
  const dialog = document.getElementById("studio-intro");
  const video = dialog.querySelector("video");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");

  function playIntro(automatic = false) {
    if (dialog.open || motion.matches) return;
    const connection = navigator.connection;
    const useBrandOnly = automatic && (connection?.saveData || /^(slow-2g|2g|3g)$/.test(connection?.effectiveType || ""));
    const openedAt = performance.now();
    const brandDuration = 700;
    try {
      dialog.showModal();
    } catch {
      dialog.setAttribute("open", "");
    }

    root.setAttribute("data-studio-intro", "playing");
    let revealing = false;
    let watchdog;
    let hardStop;
    let frameRequest;
    const playback = new AbortController();

    function reveal() {
      if (revealing) return;
      revealing = true;
      clearTimeout(watchdog);
      clearTimeout(hardStop);
      if (frameRequest !== undefined) video.cancelVideoFrameCallback?.(frameRequest);
      playback.abort();
      video.pause();
      root.setAttribute("data-studio-intro", "revealing");

      function finish() {
        dialog.removeEventListener("transitionend", onRevealEnd);
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
        root.removeAttribute("data-studio-intro");
        dialog.removeAttribute("data-video-playing");
        video.removeAttribute("src");
        video.removeAttribute("poster");
        video.load();
      }

      function onRevealEnd(event) {
        if (event.target !== dialog || event.propertyName !== "clip-path") return;
        clearTimeout(transitionFallback);
        finish();
      }

      if (motion.matches) {
        finish();
        return;
      }
      const transitionFallback = setTimeout(finish, 450);
      dialog.addEventListener("transitionend", onRevealEnd);
    }

    function resetWatchdog() {
      if (revealing) return;
      clearTimeout(watchdog);
      watchdog = setTimeout(fallback, 1600);
    }

    function fallback() {
      if (revealing) return;
      dialog.removeAttribute("data-video-playing");
      clearTimeout(watchdog);
      const remaining = brandDuration - (performance.now() - openedAt);
      if (remaining > 0) watchdog = setTimeout(reveal, remaining);
      else reveal();
    }

    const listeners = { signal: playback.signal };
    dialog.querySelector("button").addEventListener("click", reveal, listeners);
    dialog.addEventListener("cancel", event => {
      event.preventDefault();
      reveal();
    }, listeners);
    motion.addEventListener("change", event => { if (event.matches) reveal(); }, listeners);
    if (useBrandOnly) {
      hardStop = setTimeout(reveal, brandDuration);
      return;
    }

    video.addEventListener("playing", () => {
      dialog.setAttribute("data-video-playing", "");
      resetWatchdog();
    }, listeners);
    video.addEventListener("timeupdate", () => {
      if (video.currentTime >= ${blackFrameTime}) reveal();
      else resetWatchdog();
    }, listeners);
    video.addEventListener("error", fallback, { ...listeners, once: true });
    video.addEventListener("ended", reveal, { ...listeners, once: true });
    if (video.requestVideoFrameCallback) {
      function onFrame(_now, frame) {
        if (revealing) return;
        if (frame.mediaTime >= ${blackFrameTime}) reveal();
        else frameRequest = video.requestVideoFrameCallback(onFrame);
      }
      frameRequest = video.requestVideoFrameCallback(onFrame);
    }
    watchdog = setTimeout(fallback, 1050);
    hardStop = setTimeout(reveal, automatic ? 2600 : 7400);
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.poster = ${JSON.stringify(posterUrl)};
    video.src = ${JSON.stringify(videoUrl)};
    video.play()?.catch(fallback);
  }

  if (root.hasAttribute("data-studio-intro-pending")) {
    root.removeAttribute("data-studio-intro-pending");
    playIntro(true);
  }

  document.addEventListener("click", event => {
    if (event.target instanceof Element && event.target.closest("[data-play-studio-intro]")) playIntro();
  });
})();`;

export function StudioIntroHead() {
  return <script dangerouslySetInnerHTML={{ __html: prepareIntro }} />;
}

export function StudioIntro() {
  return (
    <>
      <dialog id="studio-intro" aria-label="Studio introduction" suppressHydrationWarning>
        <div className="studio-intro__brand" aria-hidden="true">The Visual Kaarigar</div>
        <video muted playsInline preload="none" aria-hidden="true" suppressHydrationWarning />
        <button type="button" className="studio-intro__skip">Skip intro</button>
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: startIntro }} />
    </>
  );
}
