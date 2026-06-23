"use client";

/* Signature element: a hairline articulation line that runs down the page.
   It draws itself once on load, and its joint nodes light amber as the
   reader scrolls past them — connected structure, moving back into place. */

import { useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { useState } from "react";

// Node positions along the 0..1000 vertical path, roughly one per section.
const NODES = [70, 205, 350, 495, 640, 780, 905, 965];

export default function Spine() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    // Light every node the reader has reached, with a little lookahead.
    const reached = NODES.filter((n) => p * 1000 + 60 >= n).length;
    setActive(reached);
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-1.5 top-0 z-30 h-screen w-7 sm:left-4 md:left-8 lg:left-[max(2rem,calc((100vw-1160px)/2-1.75rem))]"
    >
      <svg
        viewBox="0 0 40 1000"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full overflow-visible"
      >
        {/* the connective articulation path */}
        <path
          className={reduce ? "" : "spine-path"}
          style={{ ["--spine-len" as string]: "1400" }}
          d="M20 6
             C12 90 28 150 20 230
             C12 300 28 360 20 440
             C12 520 28 580 20 660
             C12 730 28 790 20 870
             C16 920 22 960 20 994"
          fill="none"
          stroke="var(--steel)"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {NODES.map((y, i) => {
          const on = i < active;
          return (
            <g key={y}>
              {/* halo for active node */}
              {on && (
                <circle
                  cx="20"
                  cy={y}
                  r="9"
                  fill="var(--amber)"
                  opacity="0.16"
                  className={reduce ? "" : "animate-nodePulse"}
                />
              )}
              <circle
                cx="20"
                cy={y}
                r="3.4"
                fill={on ? "var(--amber)" : "var(--bone)"}
                stroke={on ? "var(--amber)" : "var(--steel)"}
                strokeWidth="1.4"
                style={{ transition: "fill 0.5s ease, stroke 0.5s ease" }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
