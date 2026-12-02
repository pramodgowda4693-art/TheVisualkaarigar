const videoUrl = "/media/studio-intro.mp4";
const fontStylesheet = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Poppins:wght@300;400;500;600&display=swap";
// The authored shot reaches black on frame 140 at 24 fps.
const blackFrameTime = 5.833;

const prepareIntro = `(() => {
  let playIntro = !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    (location.pathname === "/" || location.pathname === "/index.html");
  if (playIntro) {
    try {
      const sessionKey = "tvk-studio-visited";
      playIntro = !sessionStorage.getItem(sessionKey);
      if (playIntro) sessionStorage.setItem(sessionKey, "1");
    } catch {}
  }

  if (playIntro) document.documentElement.setAttribute("data-studio-intro-pending", "");

  // On the first homepage visit, let the film start while the same fonts load behind it.
  const fontObserver = new MutationObserver(() => {
    const fonts = document.getElementById("studio-fonts");
    if (!fonts) return;
    fontObserver.disconnect();
    if (!playIntro || fonts.sheet) fonts.media = "all";
    else fonts.addEventListener("load", () => { fonts.media = "all"; }, { once: true });
  });
  fontObserver.observe(document.head, { childList: true });
})();`;

// Start from the initial HTML before the homepage is painted or hydrated.
const startIntro = `(() => {
  const root = document.documentElement;
  if (!root.hasAttribute("data-studio-intro-pending")) return;
  root.removeAttribute("data-studio-intro-pending");

  const dialog = document.getElementById("studio-intro");
  const video = dialog.querySelector("video");
  try {
    dialog.showModal();
  } catch {
    dialog.setAttribute("open", "");
  }

  root.setAttribute("data-studio-intro", "playing");
  let revealing = false;
  let watchdog;
  let fallbackTimer;
  let hardStop;

  function reveal() {
    if (revealing) return;
    revealing = true;
    clearTimeout(watchdog);
    clearTimeout(fallbackTimer);
    clearTimeout(hardStop);
    video.pause();
    root.setAttribute("data-studio-intro", "revealing");

    function finish() {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
      root.removeAttribute("data-studio-intro");
      video.removeAttribute("src");
      video.load();
    }

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const transitionFallback = setTimeout(finish, 450);
    dialog.addEventListener("transitionend", () => {
      clearTimeout(transitionFallback);
      finish();
    }, { once: true });
  }

  function resetWatchdog() {
    if (revealing) return;
    clearTimeout(watchdog);
    watchdog = setTimeout(fallback, 2400);
  }

  function fallback() {
    if (revealing || fallbackTimer) return;
    clearTimeout(watchdog);
    video.pause();
    dialog.removeAttribute("data-video-playing");
    fallbackTimer = setTimeout(reveal, 1150);
  }

  dialog.querySelector("button").addEventListener("click", reveal);
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    reveal();
  });
  video.addEventListener("playing", () => {
    dialog.setAttribute("data-video-playing", "");
    resetWatchdog();
  });
  video.addEventListener("timeupdate", () => {
    if (video.currentTime >= ${blackFrameTime}) reveal();
    else resetWatchdog();
  });
  video.addEventListener("error", fallback, { once: true });
  video.addEventListener("ended", reveal, { once: true });
  if (video.requestVideoFrameCallback) {
    function onFrame(_now, frame) {
      if (revealing) return;
      if (frame.mediaTime >= ${blackFrameTime}) reveal();
      else video.requestVideoFrameCallback(onFrame);
    }
    video.requestVideoFrameCallback(onFrame);
  }
  watchdog = setTimeout(fallback, 2000);
  hardStop = setTimeout(reveal, 7400);
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.src = ${JSON.stringify(videoUrl)};
  video.play()?.catch(fallback);
})();`;

export function StudioIntroHead() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: prepareIntro }} />
      <link id="studio-fonts" href={fontStylesheet} rel="stylesheet" media="print" suppressHydrationWarning />
      <noscript><link href={fontStylesheet} rel="stylesheet" /></noscript>
    </>
  );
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
