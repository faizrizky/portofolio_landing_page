"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "./I18nProvider";
import { LANG_COOKIE } from "@/lib/i18n";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { LogoMark } from "./Logo";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;
const TOP_THRESHOLD_PX = 40;
const HIDE_AFTER_PX = 200;

// Headroom behaviour: hides while scrolling down, comes back (with a solid
// background) when scrolling up, transparent at the very top.
export default function Navbar({ name, resumeUrl }: { name: string; resumeUrl: string }) {
  const [isHidden, setIsHidden] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsAtTop(y < TOP_THRESHOLD_PX);
      setIsHidden(y > lastY.current && y > HIDE_AFTER_PX);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { lang, t } = useI18n();
  const router = useRouter();
  const links = [
    { href: "/#work", label: t.nav.work },
    { href: "/#about", label: t.nav.about },
    { href: "/#services", label: t.nav.services },
    { href: "/#contact", label: t.nav.contact },
  ];

  // lock scrolling while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const handleLanguageSwitch = () => {
    document.cookie = `${LANG_COOKIE}=${lang === "id" ? "en" : "id"}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`;
    router.refresh();
  };
  const langToggle = (
    <button
      type="button"
      onClick={handleLanguageSwitch}
      aria-label={t.nav.switchTo}
      className="flex items-center rounded-full border border-white/25 p-1 text-xs font-semibold"
    >
      {(["id", "en"] as const).map((l) => (
        <span key={l} className={`rounded-full px-2.5 py-1 uppercase transition-colors ${lang === l ? "bg-white text-night" : "text-white/70"}`}>
          {l}
        </span>
      ))}
    </button>
  );



  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      } ${isAtTop ? "bg-transparent" : "bg-night/90 backdrop-blur-md"}`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
          <LogoMark className="h-10 w-10" />
          <span>{name.split(" ")[0]}</span>
        </Link>
        {/* desktop */}
        <ul className="hidden items-center gap-6 text-sm font-medium md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-white/90 transition-colors hover:text-accent">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={resumeUrl} download className="inline-flex items-center gap-1.5 text-white/90 transition-colors hover:text-accent">
              <Download className="h-4 w-4" aria-hidden /> {t.nav.resume}
            </a>
          </li>
          <li>{langToggle}</li>
          <li>
            <a href="/#contact" className="btn-light py-2">
              {t.nav.cta}
            </a>
          </li>
        </ul>
        {/* mobile burger */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          className="flex h-11 w-11 items-center justify-center text-white md:hidden"
        >
          <Menu className="h-8 w-8" strokeWidth={1.6} />
        </button>
      </nav>

    </header>
      {/* mobile full-screen menu, like the reference */}
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-black/50 p-2 md:hidden"
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col rounded-[2rem] bg-night px-4 py-3"
          >
            <div className="flex items-center justify-between py-2">
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
                <LogoMark className="h-10 w-10" />
                <span>{name.split(" ")[0]}</span>
              </Link>
              <button type="button" onClick={() => setIsMenuOpen(false)} aria-label="Close" className="flex h-11 w-11 items-center justify-center text-white">
                <X className="h-8 w-8" strokeWidth={1.6} />
              </button>
            </div>
            <ul className="flex flex-1 flex-col items-center justify-center gap-6 text-center font-display text-3xl font-medium text-white">
              {links.map((link, i) => (
                <motion.li key={link.href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.05 }}>
                  <a href={link.href} onClick={() => setIsMenuOpen(false)}>
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + links.length * 0.05 }}>
                <a href={resumeUrl} download onClick={() => setIsMenuOpen(false)} className="inline-flex items-center gap-2">
                  <Download className="h-6 w-6" aria-hidden /> {t.nav.resume}
                </a>
              </motion.li>
              <li className="mt-4 flex flex-col items-center gap-5">
                <a href="/#contact" onClick={() => setIsMenuOpen(false)} className="btn-light text-base">
                  {t.nav.cta}
                </a>
                {langToggle}
              </li>
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
