import gsap from "gsap";

type Pose = [x: number, y: number, angle: number, opacity: number];

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const range = (value: number, start: number, end: number) => clamp((value - start) / (end - start));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const chase = (weight: number, dt: number) => 1 - (1 - weight) ** (dt / 16.67);

const desktopScatter = [[.08, .51, -20], [.2, .88, -12], [.8, .85, 14], [.37, 1.04, -8], [.92, .48, 16], [.64, 1.04, 9]];
const mobileScatter = [[.14, .56, -14], [.39, .68, -8], [.86, .56, 12], [.22, .8, -11], [.77, .79, 9], [.52, .88, 0]];

function interpolatePose(a: Pose, b: Pose, t: number): Pose {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t), mix(a[3], b[3], t)];
}

function arcPose(slot: number, width: number, radius: number, x: number, y: number, wheel = false): Pose {
  const theta = slot * 2 * Math.asin(1.16 * width / (2 * radius));
  return [x + radius * Math.sin(theta), y + radius * (1 - Math.cos(theta)), theta * 180 / Math.PI,
    wheel ? 1 - range(Math.abs(theta), 1, 1.18) : 1];
}

export function animateStudioHero(root: HTMLDivElement) {
  const element = (name: string) => root.querySelector<HTMLElement>(`[data-story-${name}]`)!;
  const sequence = element("sequence");
  const opening = element("opening");
  const heroCopy = element("copy");
  const stage = element("stage");
  const process = element("process");
  const headline = element("headline");
  const fan = element("fan");
  const lead = stage.querySelector<HTMLElement>("[data-story-lead]")!;
  const desktopOpening = window.matchMedia("(min-width: 820px)");
  const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-story-card]"));
  const staticLayout = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 600px)");

  let scheduled = false;
  let lastTime = 0;
  let introDone = false;
  let progress: number | undefined;
  let poses: Pose[] = [];
  let w = 0, h = 0, cardWidth = 0;
  let sequenceTop = 0, sequenceDistance = 1, sequenceEnd = 0;
  let openingPoses: Pose[] = [];
  let leadScale = 1;
  let previousLeadScale = 1;
  let mobile = false;
  let needsMeasure = true;
  let lastY = -1;
  let finalCardsPainted = false;

  const measure = () => {
    w = stage.clientWidth;
    h = stage.clientHeight;
    mobile = w < 820 && w < h * 1.1;
    cardWidth = cards[0].offsetWidth;
    const preferredScale = Number(getComputedStyle(root).getPropertyValue("--lead-scale"));
    if (desktopOpening.matches) {
      fan.style.removeProperty("--fan-peak");
      leadScale = preferredScale;
    } else {
      const photoTop = heroCopy.offsetHeight + 14;
      const photoSpace = Math.max(1, h - 78 - photoTop);
      leadScale = Math.min(preferredScale, photoSpace / lead.offsetHeight);
      fan.style.setProperty("--fan-peak", `${photoTop + photoSpace / 2}px`);
    }
    openingPoses = cards.map(card => [
      card.offsetLeft, card.offsetTop, 8 * Number(getComputedStyle(card).getPropertyValue("--opening-slot")), 1,
    ]);
    sequenceTop = sequence.getBoundingClientRect().top + window.scrollY;
    sequenceDistance = Math.max(1, sequence.offsetHeight - h);
    sequenceEnd = sequenceTop + sequence.offsetHeight;
    needsMeasure = false;
  };

  const targetPose = (i: number, p: number): Pose => {
    if (p >= .41) {
      const turn = ease(range(p, .41, .57));
      const slot = (i + 12 - 3 * turn) % 12 - 5.5;
      return arcPose(slot, cardWidth, w * (mobile ? 1.28 : .71), w / 2, h * (mobile ? .76 : .84), true);
    }
    const pile: Pose = [w / 2 + (i % 3 - 1) * cardWidth * .08, h * .66 + ((i * 7) % 5 - 2) * cardWidth * .045,
      (i % 2 ? -1 : 1) * (4 + i * 1.3), 1];
    if (p >= .31) {
      const arc = arcPose(i - 5.5, cardWidth, w * (mobile ? 1.28 : .71), w / 2, h * (mobile ? .76 : .84), true);
      return interpolatePose(pile, arc, ease(range(p, .31, .41)));
    }
    if (i >= 6) return [pile[0], pile[1], pile[2], ease(range(p, .21 + (i - 6) * .009, .31))];
    const [x, y, angle] = (mobile ? mobileScatter : desktopScatter)[i];
    const scatter: Pose = [w * x, h * (h < 500 ? Math.max(y, .67) : y), angle, 1];
    const spread = interpolatePose(openingPoses[i], scatter, ease(range(p, .004, .115)));
    return interpolatePose(spread, pile, ease(range(p, .21, .31)));
  };

  const tick = () => {
    if (document.hidden) {
      gsap.ticker.remove(tick);
      scheduled = false;
      return;
    }
    const time = performance.now();
    const geometryChanged = needsMeasure;
    if (geometryChanged) measure();
    const dt = Math.min(50, lastTime ? time - lastTime : 16.67);
    lastTime = time;
    const y = window.scrollY;
    const raw = range(y, sequenceTop, sequenceTop + sequenceDistance);
    const p = progress = raw < .002 ? 0 : mix(progress ?? raw, raw, chase(mobile ? .26 : .18, dt));
    const introPlaying = document.documentElement.hasAttribute("data-studio-intro");
    if (!introDone && !introPlaying) {
      introDone = true;
      if (y - sequenceTop < h * .1) root.dataset.storyOpening = '';
    }

    const scrollWithinHero = y - sequenceTop;
    const openingEnd = h * (mobile ? .24 : .29);
    const openingFade = opening.contains(document.activeElement) && document.activeElement?.matches(":focus-visible")
      ? 1 : 1 - ease(range(scrollWithinHero, h * .09, openingEnd));
    opening.style.opacity = String(openingFade);
    opening.inert = openingFade < .15;

    let settled = true;
    if (raw < 1 || !finalCardsPainted || geometryChanged) cards.forEach((card, i) => {
      const target = targetPose(i, p);
      const current = poses[i];
      const angleJump = current && p > .41 && Math.abs(target[2] - current[2]) > 80;
      const pose = current && p > .002 && !angleJump
        ? interpolatePose(current, target, chase((mobile ? .14 : .085) + i % 4 * .009, dt))
        : target;
      poses[i] = pose;
      settled &&= Math.hypot(pose[0] - target[0], pose[1] - target[1]) < 2.5
        && Math.abs(pose[2] - target[2]) < .8 && Math.abs(pose[3] - target[3]) < .015;
      const scale = card === lead ? mix(leadScale, 1, ease(range(p, .004, .115))) : 1;
      const scaleChanged = card === lead && previousLeadScale !== scale;
      if (!current || geometryChanged || scaleChanged || current[0] !== pose[0] || current[1] !== pose[1] || current[2] !== pose[2]) {
        const [left, top] = openingPoses[i];
        card.style.transform = `translate(${pose[0] - left}px,${pose[1] - top}px) translate(-50%,-50%) rotate(${pose[2]}deg) scale(${scale})`;
      }
      if (scaleChanged) {
        lead.style.zIndex = scale > 1 ? "1" : "auto";
        previousLeadScale = scale;
      }
      if (!current || current[3] !== pose[3]) card.style.opacity = String(pose[3]);
    });
    finalCardsPainted = raw === 1 && Math.abs(raw - p) <= .00015 && settled;

    const processOpacity = openingFade === 0
      ? ease(range(scrollWithinHero, openingEnd, openingEnd + h * .09))
      : 0;
    process.style.opacity = String(processOpacity);
    process.style.visibility = processOpacity > .01 ? "visible" : "hidden";
    process.inert = processOpacity < .4;
    process.dataset.revealed = String(processOpacity > .15);

    lastY = y;

    if ((introDone || introPlaying) && Math.abs(raw - p) <= .00015 && settled) {
      gsap.ticker.remove(tick);
      scheduled = false;
      lastTime = 0;
    } else schedule();
  };

  function schedule() {
    if (scheduled || staticLayout.matches || document.hidden) return;
    if (!needsMeasure && finalCardsPainted && lastY > sequenceEnd && window.scrollY > sequenceEnd) return;
    scheduled = true;
    gsap.ticker.add(tick);
  }

  const resize = () => {
    needsMeasure = true;
    finalCardsPainted = false;
    schedule();
  };
  const observer = new ResizeObserver(resize);
  const introObserver = new MutationObserver(schedule);
  const animated = [opening, process, ...cards];
  function reset() {
    gsap.ticker.remove(tick);
    scheduled = false;
    lastTime = 0;
    introDone = false;
    progress = undefined;
    poses = [];
    previousLeadScale = 1;
    fan.style.removeProperty("--fan-peak");
    lead.style.removeProperty("z-index");
    finalCardsPainted = false;
    lastY = -1;
    animated.forEach(node => {
      if (cards.includes(node)) {
        node.style.removeProperty("transform");
        node.style.removeProperty("opacity");
      } else {
        node.removeAttribute("style");
      }
      node.removeAttribute("data-revealed");
    });
    opening.inert = false;
    process.inert = false;
    delete root.dataset.storyAnimated;
    delete root.dataset.storyOpening;
  }

  const setup = () => {
    reset();
    if (staticLayout.matches) return;
    root.dataset.storyAnimated = "true";
    needsMeasure = true;
    // Paint the initial fan in the same turn as the sticky layout is enabled.
    tick();
  };
  observer.observe(root);
  observer.observe(heroCopy);
  observer.observe(headline);
  introObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-studio-intro"] });
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", schedule, { passive: true });
  document.addEventListener("visibilitychange", schedule);
  root.addEventListener("focusin", schedule);
  root.addEventListener("focusout", schedule);
  staticLayout.addEventListener("change", setup);
  setup();

  return () => {
    reset();
    observer.disconnect();
    introObserver.disconnect();
    window.removeEventListener("resize", resize);
    window.removeEventListener("scroll", schedule);
    document.removeEventListener("visibilitychange", schedule);
    root.removeEventListener("focusin", schedule);
    root.removeEventListener("focusout", schedule);
    staticLayout.removeEventListener("change", setup);
  };
}
