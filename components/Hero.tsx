"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "./I18nProvider";

type HeroProps = {
  headlines: string[];
  subtitle: string;
};

const TYPE_DELAY_MS = 55;
const DELETE_DELAY_MS = 28;
const HOLD_FULL_LINE_MS = 3200;
const PAUSE_BEFORE_NEXT_LINE_MS = 300;

// Types a headline out, holds it, deletes it, moves to the next one — the
// site's rotating "Turn ideas into products people use" headline.
function useTypewriter(lines: string[], isEnabled: boolean) {
  const [lineIndex, setLineIndex] = useState(0);
  const [typedCount, setTypedCount] = useState(isEnabled ? 0 : lines[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  // Timer synchronisation with the clock (allowed use of useEffect); cleared on every step.
  useEffect(() => {
    if (!isEnabled) return;
    const line = lines[lineIndex];
    const isLineComplete = !isDeleting && typedCount === line.length;
    const isLineCleared = isDeleting && typedCount === 0;
    const delay = isLineComplete ? HOLD_FULL_LINE_MS : isLineCleared ? PAUSE_BEFORE_NEXT_LINE_MS : isDeleting ? DELETE_DELAY_MS : TYPE_DELAY_MS;

    const timerId = setTimeout(() => {
      if (isLineComplete) {
        if (lines.length > 1) setIsDeleting(true);
      } else if (isLineCleared) {
        setIsDeleting(false);
        setLineIndex((current) => (current + 1) % lines.length);
      } else {
        setTypedCount((current) => current + (isDeleting ? -1 : 1));
      }
    }, delay);
    return () => clearTimeout(timerId);
  }, [typedCount, isDeleting, lineIndex, lines, isEnabled]);

  const fullLine = lines[lineIndex];
  return { text: fullLine.slice(0, typedCount), isDone: typedCount === fullLine.length, fullLine };
}

export default function Hero({ headlines, subtitle }: HeroProps) {
  const reduce = useReducedMotion();
  const { t } = useI18n();
  const { text, isDone, fullLine } = useTypewriter(headlines, !reduce);
  // highlight the last word once it's fully typed (the pink bar under "use")
  const cut = fullLine.lastIndexOf(" ");
  const head = isDone && cut > 0 ? text.slice(0, cut + 1) : text;
  const tail = isDone && cut > 0 ? text.slice(cut + 1) : "";

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay },
  });

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-night pb-[4vw]">
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 pb-16 pt-32 text-center">
        <h1
          aria-label={headlines[0]}
          className="flex min-h-[2.1em] max-w-[13ch] items-center justify-center font-display text-[clamp(2.4rem,5.3vw,4.7rem)] font-bold leading-[1] tracking-tight sm:max-w-[16ch]"
        >
          <span aria-hidden>
            {head}
            {tail && <span className="bg-[linear-gradient(transparent_62%,#C76BB0_62%,#C76BB0_92%,transparent_92%)]">{tail}</span>}
            <span className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.1em] animate-pulse bg-white" />
          </span>
        </h1>

        <motion.p {...fade(0.3)} className="mt-6 max-w-2xl text-[clamp(1rem,1.5vw,1.3rem)] font-medium leading-relaxed">
          {subtitle}
        </motion.p>

        <motion.div {...fade(0.45)} className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#contact" className="btn-accent">
            {t.hero.primary}
          </a>
          <a href="#work" className="btn border border-white/40 text-white hover:bg-white/10">
            {t.hero.secondary}
          </a>
        </motion.div>
      </div>

    </section>
  );
}
