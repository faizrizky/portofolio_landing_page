"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useI18n } from "./I18nProvider";

// Two-column "Know exactly what to build and why" block: heading + copy + CTA
// on the left, rounded photo with decorative shapes on the right.
export default function About({ name, role, about }: { name: string; role: string; about: string }) {
  const { t } = useI18n();
  // paragraphs come from blank lines in the CMS text; otherwise split at the middle sentence
  const blocks = about.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const sentences = about.match(/[^.!?]+[.!?]+\s*/g) ?? [about];
  const half = Math.ceil(sentences.length / 2);
  const paragraphs =
    blocks.length > 1 ? blocks : [sentences.slice(0, half).join("").trim(), sentences.slice(half).join("").trim()].filter(Boolean);

  const rise = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.8, ease: [0.69, 0, 0.04, 1.01] },
  } as const;

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:gap-y-8 lg:px-12">
      <motion.div {...rise} className="relative md:self-end">
        <span aria-hidden className="absolute -left-10 top-3 hidden h-0 w-0 border-b-[22px] border-r-[22px] border-b-accent border-r-transparent lg:block" />
        <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-tight">
          {t.about.hello} {name}
          <span className="mt-2 block text-[0.62em] leading-snug text-indigo">{role}</span>
        </h2>
        {paragraphs.map((p) => (
          <p key={p} className="mt-6 text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.6] text-night/80">
            {p}
          </p>
        ))}
      </motion.div>

      <motion.div {...rise} transition={{ ...rise.transition, delay: 0.15 }} className="relative mx-auto w-full max-w-md md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
        <div
          aria-hidden
          className="absolute -right-6 -top-6 h-28 w-28 bg-[radial-gradient(#4B43BB_1.5px,transparent_1.5px)] [background-size:12px_12px]"
        />
        <div aria-hidden className="absolute -bottom-5 -left-5 h-24 w-24 rounded-full bg-lav" />
        <div className="relative aspect-[4/4.6] overflow-hidden rounded-[2rem]">
          <Image src="/faiz.webp" alt={`${t.about.photoAlt} ${name}`} fill sizes="(max-width: 768px) 90vw, 448px" className="object-cover" />
        </div>
      </motion.div>

      {/* own grid item: below the photo on mobile, under the text on desktop */}
      <motion.div {...rise} className="md:col-start-1 md:row-start-2 md:self-start">
        <a href="#contact" className="btn-dark w-full justify-center sm:w-auto">
          {t.about.cta}
        </a>
      </motion.div>
    </div>
  );
}
