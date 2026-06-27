/**
 * Animations.ts
 * ---------------------------------------------------------------------------
 * All animation MATH lives here, deliberately separated from the components
 * that render it. ScrollSequence.tsx asks this module "given how far through
 * the pinned scroll we are, what should everything look like right now?" and
 * applies the answer with gsap.set(). Nothing in here touches the DOM.
 *
 * The whole experience is driven by a single number: `progress`, 0 → 1,
 * supplied by one scrubbed GSAP ScrollTrigger. Every visual — the bowl
 * entrance, the six-image crossfade, the butter melt, the steam, the
 * ingredient tag — is a deterministic function of that one number, which is
 * what makes the motion feel continuous instead of six animations bolted
 * together.
 */

export const STATE_COUNT = 6;

export const STATES = [
  {
    eyebrow: "Rajma Chawal Bowl",
    title: "Rajma.\nRedefined.",
    body: "One bowl. Six layers of slow-cooked tradition.",
    tag: null as string | null,
  },
  {
    eyebrow: "01 — The Foundation",
    title: "The\nFoundation.",
    body: "Long-grain basmati rice, steamed to perfection — light, fluffy, and the quiet base for everything else.",
    tag: "Basmati rice, steamed",
  },
  {
    eyebrow: "02 — The Soul",
    title: "The\nSoul.",
    body: "Slow-cooked kidney beans. Rich, earthy, and deep in flavour after hours over a low flame.",
    tag: "Punjabi rajma, simmered 6 hrs",
  },
  {
    eyebrow: "03 — The Heart",
    title: "The\nHeart.",
    body: "Whole spices infused overnight. Every bite carries warmth, finished with fresh coriander.",
    tag: "Whole spices, infused overnight",
  },
  {
    eyebrow: "04 — The Richness",
    title: "The\nRichness.",
    body: "A slow melt begins. Cultured butter settles in, unlocking a finish that ties the bowl together.",
    tag: "Cultured butter, melted to finish",
  },
  {
    eyebrow: "Comfort. Elevated.",
    title: "Comfort.\nElevated.",
    body: "From simple ingredients to a complete experience — one bowl, built the way it's meant to be.",
    tag: "Six layers. One bowl.",
  },
] as const;

// Normalized progress breakpoints across the pinned scroll distance.
// Index i opens the "home window" for STATES[i]: [bounds[i], bounds[i+1]].
// The first window is intentionally short — it's just the bowl's entrance.
export const BOUNDS = [0, 0.08, 0.26, 0.44, 0.62, 0.8, 1] as const;

const OVERLAP_FRACTION = 0.4; // how much of a window is spent crossfading in/out

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

// Smoothstep — gentler at both ends than linear, which is what keeps the
// bowl's entrance and the butter's melt from feeling mechanical.
const ease = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};

// Monotonic "has this started yet" ramp: 0 before `start`, eases up to 1 by
// `end`, and — unlike the crossfade windows below — stays at 1 forever after.
// Used for one-way events like "butter has started melting".
const risingProgress = (p: number, start: number, end: number) =>
  ease((p - start) / Math.max(end - start, 0.0001));

export interface SequenceFrame {
  progress: number;
  activeIndex: number;
  bowl: { xVw: number; yVh: number; scale: number; rotate: number };
  imageOpacity: number[]; // length STATE_COUNT, sums to ~1 at all times
  steam: { opacity: number };
  butter: { dropY: number; melt: number };
  tagOpacity: number;
}

/** Which STATES index "owns" the current point in the scroll. */
function activeIndexFor(p: number): number {
  for (let i = BOUNDS.length - 2; i >= 0; i--) {
    if (p >= BOUNDS[i]) return i;
  }
  return 0;
}

/**
 * Crossfade opacity for image `i`. Full strength in the middle of its
 * window, easing up from 0 at the start of the window (unless it's the very
 * first image) and easing down to 0 at the end (unless it's the very last).
 * This is what gives the "Image1 → Image2" instruction real crossfade
 * opacity interpolation instead of a hard swap.
 */
function imageOpacityFor(i: number, p: number): number {
  const start = BOUNDS[i];
  const end = BOUNDS[i + 1];
  const span = end - start;
  const overlap = span * OVERLAP_FRACTION;

  if (p <= start) return i === 0 ? 1 : 0;
  if (p >= end) return i === STATE_COUNT - 1 ? 1 : 0;

  let o = 1;
  if (i > 0 && p < start + overlap) o = ease((p - start) / overlap);
  if (i < STATE_COUNT - 1 && p > end - overlap) {
    o = Math.min(o, 1 - ease((p - (end - overlap)) / overlap));
  }
  return clamp01(o);
}

/** The single entry point ScrollSequence calls on every scrub tick. */
export function computeFrame(progress: number): SequenceFrame {
  const p = clamp01(progress);

  // ---- Bowl entrance: off-canvas bottom-right → centred, with a tiny
  // overshoot in rotation so it feels placed by hand rather than snapped
  // into position. Confined to the short first window; the bowl is
  // considered "arrived" for the rest of the scroll. ----
  const entranceT = ease(p / BOUNDS[1]);
  const settleWobble = Math.sin(p * Math.PI * 2.4) * 0.6; // a living, not static, idle tilt
  const closeUpBoost = risingProgress(p, BOUNDS[4], BOUNDS[5]) * 0.05; // subtle push-in for the final two states
  const bowl = {
    xVw: lerp(34, 0, entranceT),
    yVh: lerp(42, 0, entranceT),
    scale: lerp(0.76, 1, entranceT) + closeUpBoost,
    rotate: lerp(-9, 2.4, entranceT) + settleWobble,
  };

  const imageOpacity = Array.from({ length: STATE_COUNT }, (_, i) =>
    imageOpacityFor(i, p)
  );

  const activeIndex = activeIndexFor(p);

  // ---- Steam: builds in across the Richness → Comfort hand-off and holds. ----
  const steamOpacity = risingProgress(p, BOUNDS[4] + (BOUNDS[5] - BOUNDS[4]) * 0.45, BOUNDS[5]);

  // ---- Butter: drops in during the Richness window and melts flat by its end. ----
  const butterDropY = lerp(-34, 0, risingProgress(p, BOUNDS[4], BOUNDS[4] + (BOUNDS[5] - BOUNDS[4]) * 0.35));
  const butterMelt = risingProgress(p, BOUNDS[4] + (BOUNDS[5] - BOUNDS[4]) * 0.3, BOUNDS[5]);

  return {
    progress: p,
    activeIndex,
    bowl,
    imageOpacity,
    steam: { opacity: clamp01(steamOpacity) },
    butter: { dropY: butterDropY, melt: clamp01(butterMelt) },
    tagOpacity: imageOpacity[activeIndex],
  };
}

/** Total scroll distance the pinned hero consumes, in viewport heights. */
export const PIN_SCROLL_HEIGHT_VH = 480;

export const EASE = {
  premium: "power3.out",
  silk: "power2.inOut",
};
