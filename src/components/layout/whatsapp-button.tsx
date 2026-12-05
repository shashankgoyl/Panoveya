import { siWhatsapp } from "simple-icons";
import { whatsappUrl } from "@/content/site";

/**
 * Floating "Chat on WhatsApp" button shown on every page. It opens WhatsApp
 * (app or web) with the public number and a pre-written greeting, so the
 * visitor only has to press send. Uses the official WhatsApp glyph from the
 * Simple Icons library (CC0) in white on WhatsApp green.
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
      data-track="WhatsApp floating button"
      className="group fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center gap-2.5 rounded-full bg-[#25D366] font-semibold text-[#062a17] shadow-[0_12px_30px_-8px_rgb(37_211_102/0.65)] ring-1 ring-black/5 transition hover:bg-[#1ebe5b] focus-visible:outline-offset-4 sm:right-6 sm:bottom-6 sm:w-auto sm:justify-start sm:pr-5 sm:pl-4"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-7 shrink-0 fill-white"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={siWhatsapp.path} />
      </svg>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
