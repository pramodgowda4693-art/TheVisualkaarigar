type Pose = [x: number, y: number, angle: number, opacity: number];

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const range = (value: number, start: number, end: number) => clamp((value - start) / (end - start));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const backOut = (t: number) => 1 + 2.15 * (t - 1) ** 3 + 1.15 * (t - 1) ** 2;
const chase = (weight: number, dt: number) => 1 - (1 - weight) ** (dt / 16.67);

const desktopScatter = [[.08, .51, -20], [.2, .88, -12], [.8, .85, 14], [.37, 1.04, -8], [.92, .48, 16], [.64, 1.04, 9]];
const mobileScatter = [[.14, .56, -14], [.39, .68, -8], [.86, .56, 12], [.22, .8, -11], [.77, .79, 9], [.52, .88, 0]];
const cardArrival = [.63, .7, .6, .8, .86, .53];
const planeWaypoints = [[0, -.06, .68], [.24, .13, .63], [.48, .33, .43], [.64, .39, .36], [.79, .32, .33], [1, 0, 0]];
const introEnd = 5.4;

function interpolatePose(a: Pose, b: Pose, t: number): Pose {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t), mix(a[3], b[3], t)];
}

function arcPose(slot: number, width: number, radius: number, x: number, y: number, wheel = false): Pose {
  const theta = slot * 2 * Math.asin(1.16 * width / (2 * radius));
  return [x + radius * Math.sin(theta), y + radius * (1 - Math.cos(theta)), theta * 180 / Math.PI,
    wheel ? 1 - range(Math.abs(theta), 1, 1.18) : 1];
}

function planePosition(t: number, width: number, height: number, endX: number, endY: number) {
  const points = planeWaypoints.map(([time, x, y], i) => i === planeWaypoints.length - 1
    ? [time, endX, endY]
    : [time, x * width, y * height]);
  const index = points.findIndex(([time]) => t <= time);
  const i = Math.max(1, index);
  const a = points[Math.max(0, i - 2)];
  const b = points[i - 1];
  const c = points[i];
  const d = points[Math.min(i + 1, points.length - 1)];
  const f = range(t, b[0], c[0]);
  const sample = (axis: number) => b[axis] + .5 * f * (
    c[axis] - a[axis] + f * (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]
      + f * (3 * (b[axis] - c[axis]) + d[axis] - a[axis]))
  );
  return [sample(1), sample(2)];
}

export function animateStudioHero(root: HTMLDivElement) {
  const element = (name: string) => root.querySelector<HTMLElement>(`[data-story-${name}]`)!;
  const sequence = element("sequence");
  const opening = element("opening");
  const heroCopy = element("copy");
  const stage = element("stage");
  const process = element("process");
  const headline = element("headline");
  const letters = Array.from(headline.querySelectorAll<HTMLElement>("[data-hero-letter]"));
  const accent = headline.querySelector<HTMLElement>("[data-hero-accent]")!;
  const titleCharacters = letters.length + (accent.textContent?.replace(/\s/g, "").length ?? 0);
  const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-story-card]"));
  const iconRow = root.querySelector<HTMLElement>("[data-hero-icons]")!;
  const icons = Array.from(iconRow.children) as HTMLElement[];
  const plane = root.querySelector<HTMLElement>("[data-hero-plane]")!;
  const staticLayout = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 600px)");

  let frame = 0;
  let lastTime = 0;
  let introStart = 0;
  let introDone = false;
  let progress: number | undefined;
  let poses: Pose[] = [];
  let w = 0, h = 0, cardWidth = 0;
  let sequenceTop = 0, sequenceDistance = 1, sequenceEnd = 0;
  let fanY = 0;
  let iconWidth = 0, iconStep = 0, iconX = 0, iconY = 0;
  let headlineLeft = 0, headlineWidth = 0;
  let mobile = false;
  let needsMeasure = true;
  let lastY = -1;
  let finalCardsPainted = false;

  const measure = () => {
    w = stage.clientWidth;
    h = stage.clientHeight;
    mobile = w < 820 && w < h * 1.1;
    cardWidth = cards[0].offsetWidth;
    fanY = mobile ? Math.max(h * .71, heroCopy.offsetHeight + cardWidth * .7 + 12) : h * .82;
    sequenceTop = sequence.getBoundingClientRect().top + window.scrollY;
    sequenceDistance = Math.max(1, sequence.offsetHeight - h);
    sequenceEnd = sequenceTop + sequence.offsetHeight;
    iconWidth = icons[0].offsetWidth;
    iconStep = icons[1].offsetLeft - icons[0].offsetLeft;
    iconX = (w - (icons.length - 1) * iconStep) / 2;
    const openingRect = opening.getBoundingClientRect();
    const titleRect = headline.getBoundingClientRect();
    const firstLine = headline.firstElementChild!.getBoundingClientRect();
    headlineLeft = titleRect.left - openingRect.left;
    headlineWidth = titleRect.width;
    iconY = firstLine.top - openingRect.top + firstLine.height / 2;
    iconRow.style.top = `${iconY - iconWidth / 2}px`;
    needsMeasure = false;
  };

  const finishIntro = () => {
    letters.forEach(letter => letter.style.removeProperty("clip-path"));
    accent.style.removeProperty("clip-path");
    iconRow.style.visibility = "hidden";
    plane.style.visibility = "hidden";
    introDone = true;
  };

  const paintIntro = (t: number) => {
    const fly = range(t, .33, 1.27);
    plane.style.visibility = t >= .33 && t < 1.37 ? "visible" : "hidden";
    if (t >= .33 && t < 1.37) {
      const [x, y] = planePosition(fly, w, h, iconX, iconY);
      const [px, py] = planePosition(Math.max(0, fly - .005), w, h, iconX, iconY);
      const fade = range(t, 1.27, 1.37);
      const angle = Math.atan2(y - py, x - px) * 180 / Math.PI + 28;
      plane.style.opacity = String(1 - fade);
      plane.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${angle}deg) scale(${1 - .4 * fade})`;
    }
    const reveal = range(t, 1.87, 5.26);
    const revealedCharacters = reveal * titleCharacters;
    letters.forEach((letter, i) => {
      const wipe = range(revealedCharacters - i, .15, .92);
      letter.style.clipPath = `inset(-15% ${(1 - wipe) * 100}% -20% 0)`;
    });
    const remaining = 1 - range(revealedCharacters, letters.length, titleCharacters);
    // Wipe the intact italic line and reserve room for glyphs that extend past their advance width.
    accent.style.clipPath = remaining > 0
      ? `inset(-.35em calc(${remaining * 100}% + ${remaining * .6}em - .3em) -.35em -.3em)`
      : "none";
    const morph = reveal * 17;
    iconRow.style.visibility = t >= 1.27 ? "visible" : "hidden";
    icons.forEach((icon, i) => {
      const arrive = range(t, 1.27 + i * .065, 1.61 + i * .065);
      const consume = range(morph, i * 2.4, i * 2.4 + 1.55);
      const glide = ease(range(morph, 0, 12));
      const textEdge = headlineLeft + headlineWidth * (.46 + .54 * glide);
      const x = mix(iconX + i * iconStep, Math.min(w - iconWidth / 2, textEdge + i * iconWidth * .34), glide);
      icon.style.opacity = String(clamp(arrive * 2.5) * (1 - consume));
      icon.style.transform = `translateX(${x - iconWidth / 2 - i * iconStep}px) rotate(${-80 * consume}deg) scale(${backOut(arrive)}, ${backOut(arrive) * (1 - consume * .86)})`;
      icon.style.filter = `brightness(${1 - consume * .85})`;
    });
  };

  const targetPose = (i: number, p: number, t: number): Pose => {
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
    const fan = arcPose(i - 2.5, cardWidth, w * (mobile ? 1.42 : 1), w / 2, fanY);
    if (!introDone && p < .004) {
      const arrival = range(t, cardArrival[i], cardArrival[i] + .72);
      return interpolatePose([fan[0], h + cardWidth, 8, 1], fan, backOut(arrival));
    }
    const [x, y, angle] = (mobile ? mobileScatter : desktopScatter)[i];
    const scatter: Pose = [w * x, h * (h < 500 ? Math.max(y, .67) : y), angle, 1];
    const spread = interpolatePose(fan, scatter, ease(range(p, .004, .115)));
    return interpolatePose(spread, pile, ease(range(p, .21, .31)));
  };

  const tick = (time: number) => {
    frame = 0;
    if (needsMeasure) measure();
    const dt = Math.min(50, lastTime ? time - lastTime : 16.67);
    lastTime = time;
    const y = window.scrollY;
    const raw = range(y, sequenceTop, sequenceTop + sequenceDistance);
    const p = progress = raw < .002 ? 0 : mix(progress ?? raw, raw, chase(mobile ? .26 : .18, dt));
    const introPlaying = document.documentElement.hasAttribute("data-studio-intro");
    if (!introDone && !introPlaying && !introStart) introStart = time;
    const introTime = introStart ? (time - introStart) / 1000 : 0;
    if (!introDone) {
      if (y - sequenceTop > h * .1 || introTime >= introEnd) finishIntro();
      else paintIntro(introTime);
    }

    const scrollWithinHero = y - sequenceTop;
    const openingEnd = h * (mobile ? .24 : .29);
    const openingFade = opening.contains(document.activeElement) && document.activeElement?.matches(":focus-visible")
      ? 1 : 1 - ease(range(scrollWithinHero, h * .09, openingEnd));
    opening.style.opacity = String(openingFade);
    opening.inert = openingFade < .15;

    let settled = true;
    if (raw < 1 || !finalCardsPainted || needsMeasure) cards.forEach((card, i) => {
      const target = targetPose(i, p, introTime);
      const current = poses[i];
      const angleJump = current && p > .41 && Math.abs(target[2] - current[2]) > 80;
      const pose = current && p > .002 && !angleJump
        ? interpolatePose(current, target, chase((mobile ? .14 : .085) + i % 4 * .009, dt))
        : target;
      poses[i] = pose;
      settled &&= Math.hypot(pose[0] - target[0], pose[1] - target[1]) < 2.5
        && Math.abs(pose[2] - target[2]) < .8 && Math.abs(pose[3] - target[3]) < .015;
      if (!current || current[0] !== pose[0] || current[1] !== pose[1] || current[2] !== pose[2]) {
        card.style.transform = `translate(${pose[0]}px,${pose[1]}px) translate(-50%,-50%) rotate(${pose[2]}deg)`;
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

    if ((!introDone && !introPlaying) || Math.abs(raw - p) > .00015 || !settled) {
      schedule();
    } else {
      lastTime = 0;
    }
  };

  function schedule() {
    if (frame || staticLayout.matches || document.hidden) return;
    if (!needsMeasure && finalCardsPainted && lastY > sequenceEnd && window.scrollY > sequenceEnd) return;
    frame = requestAnimationFrame(tick);
  }

  const resize = () => {
    needsMeasure = true;
    finalCardsPainted = false;
    schedule();
  };
  const observer = new ResizeObserver(resize);
  const introObserver = new MutationObserver(schedule);
  const animated = [opening, process, iconRow, plane, accent, ...cards, ...letters, ...icons];
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    introStart = 0;
    introDone = false;
    progress = undefined;
    poses = [];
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
  }

  const setup = () => {
    reset();
    if (staticLayout.matches) return;
    root.dataset.storyAnimated = "true";
    resize();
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

export function animateStudioManifesto(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>("[data-story-manifesto-stage]")!;
  const track = root.querySelector<HTMLElement>("[data-story-track]")!;
  const items = Array.from(root.querySelectorAll<HTMLElement>("[data-story-item]"));
  const staticLayout = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 600px)");
  const compactLayout = window.matchMedia("(max-width: 819px)");
  let near = false;
  let frame = 0;
  let stageHeight = 0;
  let trackWidth = 0;
  let offsets: number[] = [];

  const paint = () => {
    frame = 0;
    const section = root.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const navHeight = document.querySelector<HTMLElement>(".studio-header")?.offsetHeight ?? 78;
    let x = 0;
    if (!compactLayout.matches) {
      const lead = section.width * .065;
      const advance = viewportHeight * .32;
      const distance = Math.max(1, section.height - stageHeight);
      const progress = range(-section.top + advance, 0, distance + advance);
      x = mix(lead, Math.min(lead, section.width * .91 - trackWidth), progress);
      track.style.transform = `translate(${x}px, -50%)`;
    }
    if (section.top <= viewportHeight * .94) {
      items.forEach((item, index) => {
        if (!item.dataset.revealed && (compactLayout.matches || offsets[index] + x < section.width * .95)) {
          item.dataset.revealed = "true";
        }
      });
    }
    root.dataset.storyDark = String(section.top <= navHeight && section.bottom > navHeight);
  };

  const schedule = () => {
    if (near && !frame && !staticLayout.matches && !document.hidden) frame = requestAnimationFrame(paint);
  };

  const measure = () => {
    stageHeight = stage.offsetHeight;
    trackWidth = track.scrollWidth;
    offsets = items.map(item => item.offsetLeft);
    schedule();
  };

  const configure = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    track.style.removeProperty("transform");
    delete root.dataset.storyDark;
    items.forEach(item => { delete item.dataset.revealed; });
    if (staticLayout.matches) delete root.dataset.storyAnimated;
    else root.dataset.storyAnimated = "true";
    measure();
  };

  const intersection = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    if (!near) delete root.dataset.storyDark;
    schedule();
  }, { rootMargin: "100% 0px" });
  const observer = new ResizeObserver(measure);
  observer.observe(stage);
  observer.observe(track);
  intersection.observe(root);
  window.addEventListener("scroll", schedule, { passive: true });
  staticLayout.addEventListener("change", configure);
  compactLayout.addEventListener("change", configure);
  document.addEventListener("visibilitychange", schedule);
  configure();

  return () => {
    cancelAnimationFrame(frame);
    intersection.disconnect();
    observer.disconnect();
    window.removeEventListener("scroll", schedule);
    staticLayout.removeEventListener("change", configure);
    compactLayout.removeEventListener("change", configure);
    document.removeEventListener("visibilitychange", schedule);
  };
}
