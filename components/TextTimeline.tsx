"use client";

import { AnimatePresence, motion } from "framer-motion";
import { STATES } from "@/lib/Animations";

// One shared transition variant: fade, rise, and de-blur on enter; the
// reverse on exit. Framer Motion's AnimatePresence handles the actual
// crossfade so the outgoing state never just disappears.
const variants = {
  enter: { opacity: 0, y: 24, filter: "blur(10px)" },
  center: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -16, filter: "blur(10px)" },
};

export default function TextTimeline({ activeIndex }: { activeIndex: number }) {
  const state = STATES[activeIndex];

  return (
    <div className="relative z-10 flex h-full max-w-md flex-col justify-center gap-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 text-[13px] uppercase tracking-widest2 text-rajma-500">
            {state.eyebrow}
          </p>
          <h2 className="whitespace-pre-line font-display text-5xl italic leading-[1.05] text-cream-100 md:text-6xl">
            {state.title}
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-cream-300">
            {state.body}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Progress dashes — six states, six marks. This is a real sequence
          (the bowl is genuinely built step by step), so a step indicator
          encodes something true rather than just decorating the panel. */}
      <div className="mt-2 flex items-center gap-2">
        {STATES.map((_, i) => (
          <span
            key={i}
            className={`h-[3px] rounded-full transition-all duration-500 ${
              i === activeIndex
                ? "w-8 bg-rajma-500"
                : "w-3 bg-beige-400/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
