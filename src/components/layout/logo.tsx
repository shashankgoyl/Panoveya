import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/content/site";

/** Map-pin mark with a 360° eye: a pin, an orbit "eye" and a viewpoint dot. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden className={cn("size-8", className)}>
      <path d="M20 38.5C13.4 33 6.5 25.4 6.5 16.4a13.5 13.5 0 0 1 27 0C33.5 25.4 26.6 33 20 38.5Z" fill="#FF5B3B" />
      <ellipse cx="20" cy="16.4" rx="9.6" ry="4.4" stroke="#FFF5EA" strokeWidth="2.1" />
      <circle cx="20" cy="16.4" r="3.1" fill="#FFF5EA" />
      <circle cx="28.4" cy="14.6" r="1.9" fill="#FFC53D" />
    </svg>
  );
}

export function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "inline-flex items-center gap-2.5 font-display text-[1.35rem] font-semibold tracking-tight",
        tone === "light" ? "text-white" : "text-ink-900",
        className,
      )}
    >
      <LogoMark />
      <span>
        Spot<span className={tone === "light" ? "text-[#FF5B3B]" : "text-[#E8462A]"}>Vibe</span>
      </span>
    </Link>
  );
}
