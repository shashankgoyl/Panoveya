"use client";

import { useEffect, useRef } from "react";

type Instgrm = { Embeds: { process: () => void } };

/**
 * Instagram's official embed (sized by Instagram's own script), clipped so only
 * the reel itself shows: no header, likes or comments, and no scrolling inside.
 */
export function InstagramEmbeds({ permalinks }: { permalinks: string[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  // Instagram's script (~1.5 MB with its videos) loads only when the reels are about to scroll into view.
  useEffect(() => {
    const load = () => {
      const w = window as Window & { instgrm?: Instgrm };
      if (w.instgrm) {
        w.instgrm.Embeds.process();
        return;
      }
      if (document.getElementById("instagram-embed-js")) return;
      const s = document.createElement("script");
      s.id = "instagram-embed-js";
      s.async = true;
      s.src = "https://www.instagram.com/embed.js";
      document.body.appendChild(s);
    };
    const el = listRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      load();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [permalinks]);

  return (
    <ul ref={listRef} aria-label="Reels" className="mt-12 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto pb-4">
      {permalinks.map((link) => (
        // Only the video is shown: the frame is clipped above and below Instagram's
        // header and footer (profile name, likes, comments) and the black side bars.
        <li key={link} className="relative h-[422px] w-[238px] shrink-0 snap-start overflow-hidden rounded-2xl bg-midnight-900">
          <div className="absolute -top-[55px] -left-[51px] w-[340px]">
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={`${link}?utm_source=ig_embed`}
              data-instgrm-version="14"
              style={{ background: "#040a17", border: 0, margin: 0, minWidth: 340, maxWidth: 340, width: 340, padding: 0 }}
            >
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="block pt-[95px] pr-[67px] pb-6 pl-[67px] text-sm font-semibold text-white"
              >
                Watch this reel on Instagram
              </a>
            </blockquote>
          </div>
        </li>
      ))}
    </ul>
  );
}
