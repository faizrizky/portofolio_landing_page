"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Big centred statement that "opens" the next section, like the reference's
// "Poor UX doesn't just frustrate users…" block: an arrow drops in, a little
// burst draws itself, then the statement stays pinned and fades while the next
// (light) section slides up over it. Pair with a following section that has
// `relative z-10 -mt-[60vh]`.
export default function Signpost({ before, highlight, after }: { before: string; highlight: string; after: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const arrowY = useTransform(scrollYProgress, [0, 0.35], ["-160%", "0%"]);
  const arrowOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const draw = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
  const burstX = useTransform(scrollYProgress, [0.3, 0.6], [0, 40]);
  const burstY = useTransform(scrollYProgress, [0.3, 0.6], [0, -40]);
  const titleOpacity = useTransform(scrollYProgress, [0.5, 0.72], [1, 0]);

  return (
    <div ref={ref} className="relative h-[160vh] bg-night">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-6">
        {/* concentric rings, left */}
        <svg aria-hidden viewBox="0 0 120 120" className="absolute -left-10 top-1/3 h-40 w-40 text-sky/50">
          {[20, 35, 50].map((r) => (
            <circle key={r} cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth="1.5" />
          ))}
        </svg>

        <motion.div style={{ opacity: titleOpacity }} className="relative max-w-4xl text-center">
          {/* dropping arrow */}
          <motion.svg
            aria-hidden
            style={{ y: arrowY, opacity: arrowOpacity }}
            viewBox="0 0 40 120"
            className="mx-auto mb-10 h-28 w-10 text-peach"
          >
            <path d="M20 0 V110" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M6 94 Q20 104 20 116 Q20 104 34 94" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </motion.svg>

          <h2 className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1.08] tracking-tight">
            {before} <span className="text-accent">{highlight}</span> {after}
          </h2>

          {/* little burst that draws itself */}
          <motion.svg
            aria-hidden
            style={{ x: burstX, y: burstY }}
            viewBox="0 0 60 60"
            className="absolute -right-6 -top-4 h-14 w-14 text-sun sm:-right-12"
          >
            {["M30 22 V4", "M36 24 L50 10", "M38 30 H56", "M24 24 L10 10", "M22 30 H4"].map((d) => (
              <motion.path key={d} d={d} style={{ pathLength: draw }} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            ))}
          </motion.svg>
        </motion.div>
      </div>
    </div>
  );
}
