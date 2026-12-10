"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useI18n } from "./I18nProvider";

type Item = { question: string; problem: string; approach: string[] };

// "From product confusion to clearer growth decisions": image with decorative
// shapes on the left, problem → "Pendekatan saya" pairs on the right.
export default function ProblemApproach({ title, image, items }: { title: string; image: string; items: Item[] }) {
  const { t } = useI18n();
  const rise = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.8, ease: [0.69, 0, 0.04, 1.01] },
  } as const;

  return (
    <div className="mx-auto max-w-6xl px-6 py-28 lg:px-12">
      <div className="flex items-start justify-between gap-6">
        <motion.h2 {...rise} className="max-w-3xl font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-medium leading-[1.05] tracking-tight">
          {title}
        </motion.h2>
        {/* loopy arrow, like the reference */}
        <svg aria-hidden viewBox="0 0 120 100" className="hidden h-24 w-28 shrink-0 text-accent md:block">
          <path
            d="M6 20 C30 0 70 4 60 40 C52 66 22 50 40 30 C58 12 92 30 100 84"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M90 76 L100 88 L110 74" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      <div className="mt-16 grid items-start gap-14 md:grid-cols-2">
        <motion.div {...rise} className="relative mx-auto w-full max-w-md md:sticky md:top-28">
          <div
            aria-hidden
            className="absolute -right-6 -top-8 h-40 w-40 bg-[linear-gradient(rgba(255,255,255,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.18)_1px,transparent_1px)] [background-size:16px_16px]"
          />
          <Image
            src={image}
            alt=""
            width={1720}
            height={1592}
            sizes="(max-width: 768px) 90vw, 448px"
            className="relative h-auto w-full rounded-[2rem]"
          />
        </motion.div>

        <div className="divide-y divide-white/20">
          {items.map((item) => (
            <motion.div key={item.question} {...rise} className="py-10 first:pt-0">
              <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-bold leading-tight">{item.question}</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/70">{item.problem}</p>
              <p className="mt-6 font-bold">{t.approach.label}</p>
              <ul className="mt-3 space-y-2">
                {item.approach.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-lg">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-accent" /> {a}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
