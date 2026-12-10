"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Testimonial } from "@/lib/api";
import { initials, safeExternalUrl } from "@/lib/theme";
import { useI18n } from "./I18nProvider";

// Masonry of rounded quote cards, like the site's "Results that have made a difference".
export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const { t } = useI18n();
  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
      {testimonials.map((x, i) => (
        <motion.figure
          key={x.id}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
          className="mb-5 break-inside-avoid rounded-[2rem] border border-night/15 bg-white p-7 text-night"
        >
          <div className="flex gap-0.5 text-sun" aria-label={`${x.rating} ${t.testimonials.stars}`}>
            {Array.from({ length: x.rating }).map((_, k) => (
              <Star key={k} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <blockquote className="mt-4 whitespace-pre-line text-[15px] leading-relaxed">{x.quote}</blockquote>
          <figcaption className="mt-6 flex items-center gap-3">
            {safeExternalUrl(x.avatar) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={safeExternalUrl(x.avatar) ?? ""} alt="" className="h-11 w-11 rounded-full object-cover" />
            ) : (
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo text-sm font-bold text-white">
                {initials(x.name)}
              </span>
            )}
            <span>
              <span className="block font-bold">{x.name}</span>
              {x.title && <span className="block text-xs text-night/60">{x.title}</span>}
            </span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
