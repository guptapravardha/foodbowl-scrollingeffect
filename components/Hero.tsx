"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextTimeline from "@/components/TextTimeline";
import Ingredients from "@/components/Ingredients";
import ScrollSequence from "@/components/ScrollSequence";
import { STATE_COUNT, PIN_SCROLL_HEIGHT_VH, computeFrame } from "@/lib/Animations";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bowlWrapRef = useRef<HTMLDivElement>(null);
  const imageLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const steamRef = useRef<HTMLDivElement>(null);
  const butterRef = useRef<HTMLDivElement>(null);
  const poolRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndex = useRef(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Reduced-motion users get the finished bowl immediately, no
    // scroll-jacked pin, no forced animation.
    if (reduceMotion) {
      applyFrame(computeFrame(1));
      setActiveIndex(STATE_COUNT - 1);
      return;
    }

    // gsap.context scopes every tween/ScrollTrigger created inside it to
    // this section, so ctx.revert() on unmount cleans up the pin, the
    // spacer element, and any listeners in one call.
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${PIN_SCROLL_HEIGHT_VH}vh`,
        pin: true,
        pinSpacing: true,
        // scrub: true would track the raw scrollbar 1:1; a small number
        // instead gives a short, premium lag so motion never feels jumpy
        // on a fast flick of the wheel/trackpad.
        scrub: 1,
        onUpdate: (self) => {
          const frame = computeFrame(self.progress);
          applyFrame(frame);

          if (frame.activeIndex !== lastIndex.current) {
            lastIndex.current = frame.activeIndex;
            setActiveIndex(frame.activeIndex);
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Pushes one computed frame onto the DOM via gsap.set — never via React state. */
  function applyFrame(frame: ReturnType<typeof computeFrame>) {
    if (bowlWrapRef.current) {
      gsap.set(bowlWrapRef.current, {
        x: `${frame.bowl.xVw}vw`,
        y: `${frame.bowl.yVh}vh`,
        scale: frame.bowl.scale,
        rotate: frame.bowl.rotate,
      });
    }

    imageLayerRefs.current.forEach((el, i) => {
      if (el) gsap.set(el, { opacity: frame.imageOpacity[i] });
    });

    if (steamRef.current) {
      gsap.set(steamRef.current, { opacity: frame.steam.opacity });
    }

    if (butterRef.current) {
      gsap.set(butterRef.current, {
        y: frame.butter.dropY,
        opacity: Math.min(1, frame.butter.melt * 4),
      });
    }

    if (poolRef.current) {
      gsap.set(poolRef.current, {
        opacity: frame.butter.melt,
        scaleX: 0.6 + frame.butter.melt * 0.6,
      });
    }

    if (tagRef.current) {
      gsap.set(tagRef.current, { opacity: frame.tagOpacity });
    }

    if (wordmarkRef.current) {
      // Slow parallax drift on the giant background wordmark — moves at a
      // fraction of scroll speed so it reads as depth, not as content.
      gsap.set(wordmarkRef.current, { yPercent: -frame.progress * 6 });
    }

    if (cueRef.current) {
      // "Scroll to build" is only meaningful before the first ingredient lands.
      gsap.set(cueRef.current, {
        opacity: frame.activeIndex === 0 ? 1 - frame.imageOpacity[1] : 0,
      });
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-brown-950"
    >
      {/* Giant repeating "RAJMA" wordmark — the texture/identity layer from
          the reference design, sitting behind everything at low opacity. */}
      <div
        ref={wordmarkRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center gap-0 overflow-hidden select-none"
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="font-display text-[18vw] italic leading-[0.85] tracking-tightest text-beige-400/[0.07]"
          >
            RAJMA
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center gap-10 px-6 md:flex-row md:px-10">
        {/* Left: rotating headline / body copy */}
        <div className="w-full md:w-1/2">
          <TextTimeline activeIndex={activeIndex} />
        </div>

        {/* Right: the bowl stage — fixed-size square so every photo lines
            up identically through the crossfade. */}
        <div className="relative hidden h-[58vh] w-1/2 items-center justify-center md:flex">
          <div
            ref={bowlWrapRef}
            className="relative aspect-square w-[78%] max-w-[520px]"
          >
            <ScrollSequence
              refs={{
                imageLayers: imageLayerRefs,
                steam: steamRef,
                butter: butterRef,
                pool: poolRef,
              }}
            />
            <Ingredients ref={tagRef} activeIndex={activeIndex} />
          </div>
        </div>
      </div>

      {/* Scroll cue — only meaningful at the very start. */}
      <div
        ref={cueRef}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream-300"
      >
        <span className="text-[11px] uppercase tracking-widest2">
          Scroll to build
        </span>
        <span className="text-lg">↓</span>
      </div>
    </section>
  );
}
