import { ArrowUpRight } from "lucide-react";
import { companyLinkedIn, linkedinEmbedSrc, linkedinPosts } from "@/content/linkedin";

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/** SpotVibe's LinkedIn posts, shown with LinkedIn's own embed. Renders nothing when none are listed. */
export function LinkedInPosts() {
  const posts = linkedinPosts
    .map((urn) => ({ urn, src: linkedinEmbedSrc(urn) }))
    .filter((p): p is { urn: string; src: string } => Boolean(p.src));
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="linkedin-heading" className="bg-mist-50 py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="linkedin-heading" className="max-w-2xl text-3xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            On LinkedIn.
          </h2>
          <a
            href={companyLinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 self-start rounded-full bg-[#0a66c2] px-5 text-sm font-semibold text-white hover:brightness-110"
          >
            <LinkedInIcon className="size-4" /> Follow {companyLinkedIn.name}
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
        <ul aria-label="LinkedIn posts" className="mt-12 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto pb-4">
          {posts.map((p) => (
            <li
              key={p.urn}
              className="w-[min(504px,calc(100vw-2rem))] shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_-12px_rgb(4_10_23/0.25)] ring-1 ring-midnight-900/8"
            >
              <iframe
                src={p.src}
                title="SpotVibe post on LinkedIn"
                loading="lazy"
                className="block h-[670px] w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
