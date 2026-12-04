import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/content/site";

/**
 * Floating "Chat on WhatsApp" button shown on every page. It opens WhatsApp
 * (app or web) with the public number and a pre-written greeting, so the
 * visitor only has to press send.
 */
export function WhatsAppButton() {
  const href = whatsappUrl();
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SpotVibe on WhatsApp (opens WhatsApp with a message ready to send)"
      className="group fixed right-4 bottom-4 z-40 inline-flex h-14 items-center gap-2.5 rounded-full bg-[#25D366] pr-4 pl-4 font-semibold text-[#062a17] shadow-[0_12px_30px_-8px_rgb(37_211_102/0.65)] ring-1 ring-black/5 transition hover:bg-[#1ebe5b] focus-visible:outline-offset-4 sm:right-6 sm:bottom-6 sm:pr-5"
    >
      <MessageCircle aria-hidden className="size-6 shrink-0" strokeWidth={2.25} />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
