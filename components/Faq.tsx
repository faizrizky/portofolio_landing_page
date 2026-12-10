"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useI18n } from "./I18nProvider";

// "People also ask": title on the left, accordion on the right (first item open).
export default function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-28 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:px-12">
      <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-tight">{t.faq.title}</h2>
      <div className="border-b border-night/20">
        {t.faq.items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="border-t border-night/20">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-bold sm:text-xl"
              >
                {item.q}
                {isOpen ? <Minus className="h-5 w-5 shrink-0" /> : <Plus className="h-5 w-5 shrink-0" />}
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 leading-relaxed text-night/75">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
