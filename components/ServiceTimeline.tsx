"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, type MotionValue } from "framer-motion";
import { Check } from "lucide-react";
import type { Service } from "@/lib/api";
import { useI18n } from "./I18nProvider";

const tints = ["#C7BEF8", "#F9DC54", "#40EB98", "#E79D8D", "#65CBF1", "#BBDCE8"];
const lines = (v?: string | null) => (v ?? "").split("\n").map((s) => s.trim()).filter(Boolean);

// Line icons per stage (idea → design → build → launch → grow), drawn stroke by stroke.
const ICONS: string[][] = [
  // lightbulb with rays
  ["M48 18 C35 18 27 28 27 39 C27 47 32 52 36 57 V65 H60 V57 C64 52 69 47 69 39 C69 28 61 18 48 18 Z", "M40 73 H56", "M43 81 H53", "M42 48 L48 41 L54 48", "M14 39 H6", "M90 39 H82", "M22 15 L17 10", "M74 15 L79 10"],
  // wireframe window
  ["M14 18 H82 Q88 18 88 24 V72 Q88 78 82 78 H14 Q8 78 8 72 V24 Q8 18 14 18 Z", "M8 30 H88", "M30 30 V78", "M40 42 H76", "M40 54 H66", "M40 66 H72"],
  // code window
  ["M14 18 H82 Q88 18 88 24 V72 Q88 78 82 78 H14 Q8 78 8 72 V24 Q8 18 14 18 Z", "M8 30 H88", "M36 44 L26 54 L36 64", "M60 44 L70 54 L60 64", "M52 40 L44 68"],
  // rocket
  ["M48 10 C62 22 66 40 60 60 H36 C30 40 34 22 48 10 Z", "M48 27 a7 7 0 1 0 0.01 0", "M36 46 L26 62 L36 59", "M60 46 L70 62 L60 59", "M42 67 Q48 86 54 67"],
  // growth chart
  ["M14 12 V84 H88", "M24 84 V66 H32 V84", "M40 84 V58 H48 V84", "M56 84 V50 H64 V84", "M72 84 V42 H80 V84", "M22 38 L40 26 L54 32 L78 14", "M66 14 H78 V26"],
];

function StageIcon({ index, className }: { index: number; className?: string }) {
  return (
    <svg viewBox="0 0 96 96" className={className} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ICONS[index % ICONS.length].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.15 + i * 0.2, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-1.5 text-sm text-white/85">
      {items.map((p) => (
        <li key={p} className="flex items-start gap-2">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {p}
        </li>
      ))}
    </ul>
  );
}

// Stage label in a 64px circle whose green ring draws itself as the step scrolls in.
function StageCircle({ label, progress, isActive }: { label: string; progress: MotionValue<number>; isActive: boolean }) {
  return (
    <span className="absolute left-0 top-0 flex h-16 w-16 items-center justify-center rounded-full bg-night">
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx="32" cy="32" r="30.5" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="1.5" />
        <motion.circle cx="32" cy="32" r="30.5" fill="none" stroke="#40EB98" strokeWidth="2" style={{ pathLength: progress }} />
      </svg>
      <span className={`relative px-1 text-center text-[11px] font-semibold leading-tight ${isActive ? "text-white" : "text-white/70"}`}>
        {label}
      </span>
    </span>
  );
}

// One step: the ring and the green line below the circle fill as you scroll.
const ACCORDION_EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function Step({
  service,
  index,
  isActive,
  isLast,
  onActive,
  contactHref,
  open,
  onToggle,
}: {
  service: Service;
  index: number;
  isActive: boolean;
  isLast: boolean;
  onActive: () => void;
  contactHref: string;
  open: boolean;
  onToggle: () => void;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress: ring } = useScroll({ target: ref, offset: ["start 0.95", "start 0.55"] });
  const { scrollYProgress: line } = useScroll({ target: ref, offset: ["start 0.55", "end 0.55"] });

  return (
    <motion.li
      ref={ref}
      onViewportEnter={onActive}
      viewport={{ margin: "-45% 0px -45% 0px" }}
      className={`relative pb-14 pl-20 transition-opacity md:pb-20 md:pl-24 duration-500 last:pb-0 ${isActive ? "opacity-100" : "opacity-40"}`}
    >
      {!isLast && (
        <>
          <span aria-hidden className="absolute bottom-0 left-8 top-16 w-px bg-white/20" />
          <motion.span aria-hidden style={{ scaleY: line }} className="absolute bottom-0 left-8 top-16 w-px origin-top bg-accent" />
        </>
      )}
      <StageCircle label={service.stage || String(index + 1)} progress={ring} isActive={isActive} />

      <h3 className="flex items-center justify-between gap-4 border-y border-white/20 py-3 font-display text-2xl font-bold">
        {service.title}
        {/* mobile: accordion toggle, like the reference */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`service-panel-${index}`}
          aria-label={service.title}
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300 hover:bg-white/10 md:hidden"
        >
          {/* plus that rotates into a minus */}
          <span aria-hidden className={`relative block h-6 w-6 transition-transform duration-500 ${ACCORDION_EASE} ${open ? "rotate-180" : "rotate-0"}`}>
            <span className="absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 rounded-full bg-current" />
            <span className={`absolute left-1/2 top-0 h-6 w-0.5 -translate-x-1/2 rounded-full bg-current transition-transform duration-500 ${ACCORDION_EASE} ${open ? "scale-y-0" : "scale-y-100"}`} />
          </span>
        </button>
      </h3>
      {/* mobile accordion: height animates via grid rows; always open from md up */}
      <div
        id={`service-panel-${index}`}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 md:visible md:grid-rows-[1fr] md:opacity-100 ${ACCORDION_EASE} ${open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
      >
      <div className={`min-h-0 overflow-hidden transition-transform duration-500 md:translate-y-0 ${ACCORDION_EASE} ${open ? "translate-y-0" : "-translate-y-3"}`}>
      {/* mobile: the colour card moves inside each step */}
      <div className="mt-5 flex aspect-[4/3] items-center justify-center rounded-3xl text-night md:hidden" style={{ backgroundColor: tints[index % tints.length] }}>
        <span className="relative flex h-36 w-36 items-center justify-center">
          <span aria-hidden className="absolute inset-0 rounded-full bg-white/45" />
          <StageIcon index={index} className="relative h-20 w-20" />
        </span>
      </div>
      <p className="mt-4 max-w-xl leading-relaxed text-white/80">{service.description}</p>
      <Checks items={lines(service.points)} />
      {lines(service.benefits).length > 0 && (
        <>
          <p className="mt-6 text-sm font-bold">{t.services.why}</p>
          <Checks items={lines(service.benefits)} />
        </>
      )}
      <a href={contactHref} target="_blank" rel="noopener noreferrer" className="btn-accent mt-7 w-full justify-center py-2 sm:w-auto">
        {t.services.discuss} {service.title.split(/[,&]/)[0].trim()}
      </a>
      </div>
      </div>
    </motion.li>
  );
}

// "Find the service that's right for your product": a sticky colour card on the
// left redraws the icon of whichever step of the timeline is in view.
export default function ServiceTimeline({ services, contactHref }: { services: Service[]; contactHref: string }) {
  const [active, setActive] = useState(0);
  const [openStep, setOpenStep] = useState<number | null>(0);

  return (
    <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="hidden md:block">
        <div className="sticky top-32">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex aspect-[4/3] items-center justify-center rounded-3xl text-night"
              style={{ backgroundColor: tints[active % tints.length] }}
            >
              <span className="relative flex h-48 w-48 items-center justify-center">
                <span aria-hidden className="absolute inset-0 rounded-full bg-white/45" />
                <span aria-hidden className="absolute -right-3 top-6 h-3 w-3 rounded-full bg-night/70" />
                <span aria-hidden className="absolute -left-2 bottom-8 h-2 w-2 rounded-full bg-night/50" />
                <StageIcon index={active} className="relative h-28 w-28" />
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ol className="relative">
        {services.map((s, i) => (
          <Step
            key={s.id}
            service={s}
            index={i}
            isActive={i === active}
            isLast={i === services.length - 1}
            onActive={() => setActive(i)}
            contactHref={contactHref}
            open={openStep === i}
            onToggle={() => setOpenStep(openStep === i ? null : i)}
          />
        ))}
      </ol>
    </div>
  );
}
