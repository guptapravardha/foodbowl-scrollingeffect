"use client";

import Image from "next/image";
import { STATES } from "@/lib/Animations";

/**
 * ScrollSequence.tsx
 * ---------------------------------------------------------------------------
 * Purely the six-photo crossfade stack. It owns no scroll logic at all —
 * Hero.tsx computes opacities every scrub tick and writes them straight to
 * these DOM nodes via the refs passed in. Keeping this component "dumb"
 * means the image system can be re-themed or re-ordered without touching
 * any animation code.
 */

export const IMAGE_SRCS = [
  "/images/bowl-1.jpg", // empty bowl
  "/images/bowl-2.jpg", // + basmati rice
  "/images/bowl-3.jpg", // + rajma
  "/images/bowl-4.jpg", // + whole spices / herbs
  "/images/bowl-5.jpg", // + butter, melting
  "/images/bowl-6.jpg", // finished, steaming
];

export interface ScrollSequenceRefs {
  imageLayers: React.MutableRefObject<(HTMLDivElement | null)[]>;
  steam: React.RefObject<HTMLDivElement>;
  butter: React.RefObject<HTMLDivElement>;
  pool: React.RefObject<HTMLDivElement>;
}

export default function ScrollSequence({ refs }: { refs: ScrollSequenceRefs }) {
  return (
    <>
      {/* Six stacked photos, crossfaded by opacity — never swapped. */}
      {IMAGE_SRCS.map((src, i) => (
        <div
          key={src}
          ref={(el) => {
            refs.imageLayers.current[i] = el;
          }}
          className="absolute inset-0 overflow-hidden rounded-full"
          style={{ opacity: i === 0 ? 1 : 0 }}
        >
          <Image
            src={src}
            alt={STATES[i].eyebrow}
            fill
            sizes="(max-width: 768px) 0px, 520px"
            priority={i < 2}
            className="object-cover"
          />
        </div>
      ))}

      {/* Steam — ambient CSS-driven wisps; scroll only controls whether
          they're visible, the rise/fade motion itself loops on its own. */}
      <div
        ref={refs.steam}
        aria-hidden
        className="pointer-events-none absolute -top-10 left-1/2 z-20 -translate-x-1/2 opacity-0"
      >
        <div className="flex gap-3">
          <span className="motion-safe-only block h-16 w-3 rounded-full bg-cream-100/40 blur-md animate-steamRise [animation-delay:0s]" />
          <span className="motion-safe-only block h-20 w-3 rounded-full bg-cream-100/40 blur-md animate-steamRise [animation-delay:0.6s]" />
          <span className="motion-safe-only block h-16 w-3 rounded-full bg-cream-100/40 blur-md animate-steamRise [animation-delay:1.2s]" />
        </div>
      </div>

      {/* Butter cube — drops in and "melts" (a growing soft pool underneath)
          purely as a function of scroll progress. */}
      <div
        ref={refs.butter}
        className="pointer-events-none absolute left-1/2 top-[34%] z-20 h-5 w-5 -translate-x-1/2 rounded-[3px] bg-[#F3D98B] opacity-0 shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
      />
      <div
        ref={refs.pool}
        className="pointer-events-none absolute left-1/2 top-[38%] z-10 h-3 w-10 -translate-x-1/2 rounded-full bg-[#F3D98B]/50 blur-[3px] opacity-0"
      />
    </>
  );
}
