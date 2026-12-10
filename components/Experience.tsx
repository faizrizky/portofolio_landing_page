"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useI18n } from "./I18nProvider";

// "Here's what you'll experience when we work together": centred title with a
// loopy arrow, photo on the left, checklist + CTA on the right.
export default function Experience({ image, contactHref }: { image: string; contactHref: string }) {
  const { t } = useI18n();
  const rise = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.8, ease: [0.69, 0, 0.04, 1.01] },
  } as const;

  return (
    <div className="mx-auto max-w-6xl px-6 py-28 lg:px-12">
      <div className="relative mx-auto max-w-3xl text-center">
        <motion.h2 {...rise} className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-tight">
          {t.experience.title}
        </motion.h2>
        <svg aria-hidden viewBox="0 0 120 100" className="absolute -right-16 top-0 hidden h-16 w-20 text-sun lg:block">
          <path d="M6 20 C30 0 70 4 60 40 C52 66 22 50 40 30 C58 12 92 30 100 84" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <path d="M90 76 L100 88 L110 74" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      <div className="mt-16 grid items-center gap-14 md:grid-cols-2">
        <motion.div {...rise} className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute -left-8 -top-8 h-24 w-24 bg-[radial-gradient(rgba(255,255,255,.35)_1.5px,transparent_1.5px)] [background-size:12px_12px]" />
          <Image src={image} alt="" width={954} height={1129} sizes="(max-width: 768px) 90vw, 448px" className="relative h-auto w-full rounded-[2rem]" />
        </motion.div>

        <motion.div {...rise}>
          <ul className="space-y-4">
            {t.experience.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-lg leading-snug text-white/90">
                <Check className="mt-1 h-5 w-5 shrink-0 text-accent" /> {item}
              </li>
            ))}
          </ul>
          <a href={contactHref} target="_blank" rel="noopener noreferrer" className="btn-accent mt-10 w-full justify-center sm:w-auto">
            {t.experience.cta}
          </a>
        </motion.div>
      </div>
    </div>
  );
}
