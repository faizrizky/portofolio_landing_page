import { MessageSquareText } from "lucide-react";

// Yellow chat bubble with a spinning dashed ring, bottom-right on every page.
export default function FloatingContact({ href, label }: { href: string; label: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      aria-label={label}
      className="group fixed bottom-6 right-6 z-40 flex h-16 w-16 items-center justify-center"
    >
      <span className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-white/80" />
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sun text-night transition-transform duration-300 group-hover:scale-110">
        <MessageSquareText className="h-5 w-5" />
      </span>
    </a>
  );
}
