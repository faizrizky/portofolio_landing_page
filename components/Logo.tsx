// Faiz monogram: a geometric "F" on the accent green, with the site's triangle motif.
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Faiz">
      <rect width="64" height="64" rx="18" fill="#40EB98" />
      <path d="M20 15 H45 V24 H30 V29 H41 V38 H30 V49 H20 Z" fill="#151618" />
      <path d="M38 49 L49 49 L49 38 Z" fill="#4B43BB" />
    </svg>
  );
}
