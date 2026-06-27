"use client";

import { forwardRef } from "react";
import { STATES } from "@/lib/Animations";

// One anchor position per state so the tag doesn't sit in the exact same
// spot for six states straight — it orbits the bowl a little, like a real
// spec callout would move to avoid whatever it's pointing at.
const ANCHORS = [
  "top-[8%] right-[6%]",
  "top-[14%] right-[2%]",
  "top-[6%] left-[4%]",
  "bottom-[18%] right-[0%]",
  "top-[10%] left-[0%]",
  "bottom-[10%] left-[6%]",
];

const Ingredients = forwardRef<HTMLDivElement, { activeIndex: number }>(
  function Ingredients({ activeIndex }, ref) {
    const tag = STATES[activeIndex].tag;
    if (!tag) return null;

    return (
      <div
        ref={ref}
        className={`pointer-events-none absolute z-20 hidden opacity-0 md:block ${ANCHORS[activeIndex]}`}
      >
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-rajma-500" />
          <span className="h-px w-10 bg-beige-400/40" />
          <span className="whitespace-nowrap rounded-full border border-beige-400/25 bg-brown-950/60 px-4 py-2 text-[12px] uppercase tracking-widest2 text-cream-300 backdrop-blur-sm">
            {tag}
          </span>
        </div>
      </div>
    );
  }
);

export default Ingredients;
