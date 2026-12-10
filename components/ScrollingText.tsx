"use client";

import { Fragment, useEffect, useRef } from "react";
import { useI18n } from "./I18nProvider";

// Footer marquee, rebuilt from the reference's <scrolling-text>:
// - every copy of the phrase slides by its own width every 10s (row 1 left, row 2 right, 30% opacity)
// - a yellow dot separates the words and a green triangle trails each phrase
// - the two badges drift across the full width every 20s, in opposite directions
// - a pink wave wobbles underneath, its amplitude "breathing" small → tall → small
const COPIES = 5;
const SMALL = 6;
const TALL = 9;

function Triangle() {
  return (
    <svg viewBox="0 0 26 41" className="ml-[0.085em] w-[clamp(50px,5.25vw,5.25vw)] origin-top scale-50 self-start" aria-hidden>
      <path d="M0 41L41 0L41 41L0 41Z" fill="#40EB98" />
    </svg>
  );
}

export default function ScrollingText() {
  const { t } = useI18n();
  const waveRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let amp = SMALL;
    let target = TALL;
    let phase = 0;
    let raf = 0;
    let lastSwitch = performance.now();
    const tick = (now: number) => {
      // hold small for 2s, tall for 0.75s, easing 0.5 per ~50ms like the reference
      if (now - lastSwitch > (target === TALL ? 2000 : 750)) {
        target = target === TALL ? SMALL : TALL;
        lastSwitch = now;
      }
      amp += Math.sign(target - amp) * Math.min(Math.abs(target - amp), 0.16);
      let d = "";
      for (let x = 5; x <= 185; x += 1.5) d += `${x === 5 ? "M" : "L"}${x},${(45 + amp * Math.sin((x + phase) / 6)).toFixed(2)} `;
      waveRef.current?.setAttribute("d", d);
      phase += 0.8;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const heading = "inline-flex items-center pl-[0.075em] text-[clamp(84px,15vw,15vw)] font-black uppercase leading-[0.766] tracking-[-0.04em]";

  return (
    <div aria-hidden className="overflow-hidden py-[6vw] font-display text-white">
      <div className="animate-badge-scroll-rev mb-[1.125vw] inline-block">
        <span className="pill border-0 bg-indigo px-4 py-2 text-base text-white">{t.marquee.pillTop}</span>
      </div>

      <div className="whitespace-nowrap">
        {Array.from({ length: COPIES }).map((_, i) => (
          <span key={i} className={`${heading} animate-st-left`}>
            {t.marquee.top.map((part, j) => (
              <Fragment key={part}>
                {j > 0 && <strong className="text-sun">.</strong>}
                {part}
              </Fragment>
            ))}
            <Triangle />
          </span>
        ))}
      </div>
      <div className="whitespace-nowrap opacity-30">
        {Array.from({ length: COPIES }).map((_, i) => (
          <span key={i} className={`${heading} animate-st-right pl-[0.25em]`}>
            {t.marquee.bottom}
          </span>
        ))}
      </div>

      <div className="animate-badge-scroll mt-[1.125vw] inline-block">
        <span className="pill border-0 bg-sky px-4 py-2 text-base text-night">{t.marquee.pillBottom}</span>
      </div>

      <svg viewBox="0 0 190 90" className="mx-auto mt-[4.375vw] block aspect-[1.75] w-[clamp(160px,10vw,10vw)]">
        <path ref={waveRef} fill="none" stroke="#F8C7CC" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}
