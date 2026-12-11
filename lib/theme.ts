// Per-category "page theme color", like each case study on rhdigital has its own.
export const categoryTheme: Record<string, { bg: string }> = {
  web: { bg: "#C7BEF8" },
  mobile: { bg: "#E79D8D" },
  api: { bg: "#40EB98" },
  tool: { bg: "#F9DC54" },
};

export const themeFor = (category: string) => categoryTheme[category] ?? categoryTheme.web;

const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const DARK_LUMINANCE_THRESHOLD = 0.45;

// Relative luminance (WCAG) of a #RRGGBB colour, 0 = black, 1 = white.
const luminanceOf = (hex: string) => {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

// The project's own base colour from the CMS, falling back to its category colour.
export const projectColor = (project: { category: string; accentColor?: string | null }) => {
  const background = project.accentColor && HEX_COLOR.test(project.accentColor) ? project.accentColor : themeFor(project.category).bg;
  return { background, isDark: luminanceOf(background) < DARK_LUMINANCE_THRESHOLD };
};

// Anchor of a project's card on the home page, so "back" lands on the card that was opened.
export const projectAnchorId = (slug: string) => `project-${slug}`;

export const splitList = (value: string) =>
  value
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);

// One URL per line (URLs may contain commas, so never split them on ",").
export const splitLines = (value: string) =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// Only http(s) links reach an href, whatever the CMS sends (defense in depth).
export const safeExternalUrl = (url: string | null | undefined) => {
  if (!url) return null;
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:" ? parsedUrl.toString() : null;
  } catch {
    return null;
  }
};

export const waLink = (whatsapp: string | null, message: string) => {
  const digits = whatsapp?.replace(/\D/g, "") ?? "";
  return digits.length >= 8
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : null;
};
