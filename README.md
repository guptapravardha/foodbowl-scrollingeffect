# Rajma. Redefined.

A cinematic, Apple-keynote-style scroll experience for a single product: the
Rajma Chawal Bowl. The hero pins full-screen while six bowl photos crossfade
through it — rice, rajma, spices, butter, steam — driven entirely by scroll
position, then releases into normal scrolling for the closing section.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger (the pin + scrub + bowl/steam/butter motion)
- Framer Motion (the left-side text crossfades)
- Lenis (smooth scroll, wired into GSAP's ticker)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first `npm run dev`/`npm run build` needs an
internet connection once, to fetch the Fraunces/Inter font files (handled
automatically by `next/font/google`, then self-hosted from then on).

## Swapping in real photography

Six **placeholder** images were generated programmatically so the project
runs out of the box — they are simple, flat illustrations, not photos. Drop
your real photography into `public/images/`, replacing these files with
identical names (same square-ish aspect ratio works best, since each layer
is cropped to a circle):

| File | Should show |
|---|---|
| `bowl-1.jpg` | Empty ceramic bowl |
| `bowl-2.jpg` | + steamed basmati rice |
| `bowl-3.jpg` | + slow-cooked rajma |
| `bowl-4.jpg` | + whole spices / fresh herbs folded in |
| `bowl-5.jpg` | + butter beginning to melt in |
| `bowl-6.jpg` | Finished bowl, plated |

No code changes needed — `components/ScrollSequence.tsx` just reads these
six paths.

## How the scroll sequence works

Everything is driven by one number: how far through the pinned hero you've
scrolled (`0 → 1`). That's computed once per scroll tick in
`lib/Animations.ts` (`computeFrame`), which has zero DOM/React code in it —
it's pure math, easy to tweak or unit test in isolation. `components/Hero.tsx`
is the only place that *applies* the result, writing it straight to the DOM
with `gsap.set()` for the continuous stuff (bowl position, image opacity,
steam, butter) and to React state only for the few things that change in
discrete steps (which headline/tag is showing).

```
lib/Animations.ts      → pure scroll-progress → values math (no DOM)
components/Hero.tsx    → owns the GSAP ScrollTrigger pin, applies values
components/ScrollSequence.tsx → the 6 stacked, crossfading bowl photos
components/TextTimeline.tsx   → left-side headline/body, fade+rise+blur
components/Ingredients.tsx    → the floating ingredient tag callout
components/Navbar.tsx         → sticky, blurs on scroll
components/SmoothScroll.tsx   → Lenis, wired to GSAP's ticker
```

### Tuning the pacing

- `PIN_SCROLL_HEIGHT_VH` in `lib/Animations.ts` — how much scroll distance
  the whole sequence takes (in viewport heights). Larger = slower, more
  deliberate build.
- `BOUNDS` in the same file — where each of the six states starts/ends
  along that `0 → 1` progress range. The first window is intentionally
  short; it's just the bowl's entrance.
- `OVERLAP_FRACTION` — how much of each window is spent crossfading into
  the next image, rather than holding fully visible.

### Accessibility

`prefers-reduced-motion: reduce` is respected in both `Hero.tsx` and
`SmoothScroll.tsx` — those users get the finished bowl immediately, with
native (non-scroll-jacked) scrolling and no forced animation.
