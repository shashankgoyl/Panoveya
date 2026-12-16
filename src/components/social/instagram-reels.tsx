import { ArrowUpRight } from "lucide-react";
import { siInstagram } from "simple-icons";
import { companyInstagram, instagramReels, reelEmbedSrc } from "@/content/reels";

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d={siInstagram.path} />
    </svg>
  );
}

/**
 * Reels from @spotvibe360, playable on the page (Instagram's own embed).
 * With no reels listed yet it shows a follow card, or nothing when `hideWhenEmpty`.
 */
export function InstagramReels({ hideWhenEmpty = false, limit = 6 }: { hideWhenEmpty?: boolean; limit?: number }) {
  const reels = instagramReels
    .map((link) => ({ link, src: reelEmbedSrc(link) }))
    .filter((r): r is { link: string; src: string } => Boolean(r.src))
    .slice(0, limit);
  if (reels.length === 0 && hideWhenEmpty) return null;

  return (
    <section id="reels" aria-labelledby="reels-heading" className="bg-midnight-950 py-20 text-white lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="reels-heading" className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Watch our reels.
          </h2>
          <a
            href={companyInstagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 self-start rounded-full bg-white px-5 text-sm font-semibold text-midnight-950 hover:bg-mint-200"
          >
            <InstagramIcon className="size-4" /> Follow @{companyInstagram.handle}
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
        {reels.length > 0 ? (
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reels.map((r, i) => (
              <li key={r.src} className="overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-white/10">
                <iframe
                  src={r.src}
                  title={`SpotVibe Instagram reel ${i + 1}`}
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
                  allowFullScreen
                  className="block h-[620px] w-full border-0"
                />
              </li>
            ))}
          </ul>
        ) : (
          <a
            href={companyInstagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 flex flex-col items-start gap-4 rounded-[1.5rem] bg-white/5 p-8 ring-1 ring-white/10 transition hover:bg-white/8 sm:flex-row sm:items-center"
          >
            <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]">
              <InstagramIcon className="size-7 text-white" />
            </span>
            <span>
              <span className="block text-lg font-semibold">@{companyInstagram.handle}</span>
              <span className="mt-1 block text-slate-300">Behind-the-scenes and 360° walkthroughs of the spaces we shoot.</span>
            </span>
          </a>
        )}
      </div>
    </section>
  );
}
