import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark / light section palette (inspired by rhdigital.co.uk)
        night: "#151618",
        cream: "#F4F2EB",
        paper: "#FBFBFB",
        ink: "#FFFFFF",
        muted: "#9A9BA1",
        accent: "#40EB98", // primary CTA green
        lav: "#C7BEF8",
        indigo: "#4B43BB",
        sun: "#F9DC54",
        peach: "#E79D8D",
        sky: "#65CBF1",
        // legacy names still used by lightbox / markdown
        bg: "#151618",
        func: "#40EB98",
      },
      fontFamily: {
        display: ["var(--font-jakarta)", "sans-serif"],
        body: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      borderRadius: {
        "4xl": "2rem",
        section: "4vw",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        "badge-scroll": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(100vw)" },
        },
        "st-left": { from: { transform: "translateX(0)" }, to: { transform: "translateX(-100%)" } },
        "st-right": { from: { transform: "translateX(-100%)" }, to: { transform: "translateX(0)" } },
        "marquee-right": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-left": "marquee 30s linear infinite",
        "marquee-right": "marquee-right 30s linear infinite",
        "spin-slow": "spin-slow 12s linear infinite",
        "badge-scroll": "badge-scroll 20s linear infinite",
        "badge-scroll-rev": "badge-scroll 20s linear infinite reverse",
        "st-left": "st-left 10s linear infinite",
        "st-right": "st-right 10s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
