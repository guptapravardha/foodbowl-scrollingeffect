"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Respect reduced-motion: skip Lenis entirely and let the browser's
    // native (instant) scrolling take over. ScrollSequence also checks this
    // flag and short-circuits its pin/scrub for the same users.
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.1,
    });

    // Keep ScrollTrigger's internal scroll position in sync with Lenis'
    // virtual scroll — without this, pinning drifts out of sync with what
    // the user actually sees.
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis from GSAP's ticker (instead of its own requestAnimationFrame)
    // so both systems update on exactly the same frame. This is the
    // recommended Lenis + GSAP wiring and is what keeps things at 60fps
    // without the two tickers fighting each other.
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
