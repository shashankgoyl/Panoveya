import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IndustryIcon } from "@/components/industries/industry-visual";
import { industries } from "@/content/industries";

/** Grid of the spaces we shoot: photo tiles with depth, each linking to its industry page. */
export function IndustriesStrip() {
  return (
    <section id="industries" aria-labelledby="industries-heading" className="bg-mist-50 py-20 lg:py-28">
      <div className="container-page">
        <h2 id="industries-heading" className="max-w-2xl text-3xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
          For every space people choose with their eyes.
        </h2>
        <ul className="mt-12 grid grid-cols-2 gap-3 [perspective:1200px] sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
          {industries.map((industry, i) => (
            <li key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-midnight-950 shadow-[0_1px_2px_rgb(4_10_23/0.12),0_12px_28px_-10px_rgb(4_10_23/0.45)] ring-1 ring-midnight-900/10 transition duration-500 ease-out [transform-style:preserve-3d] hover:shadow-[0_2px_4px_rgb(4_10_23/0.15),0_28px_50px_-14px_rgb(4_10_23/0.6)] hover:[transform:translateY(-6px)_rotateX(6deg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint-500"
              >
                <IndustryBackdrop slug={industry.slug} image={industry.image?.src} index={i} />
                {/* Depth: dark fade for legibility plus a glossy top highlight */}
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/35 to-midnight-950/0" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/0 to-transparent opacity-60 transition group-hover:opacity-90" />
                <span aria-hidden className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15" />

                <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 ring-1 ring-white/25 backdrop-blur transition group-hover:opacity-100">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>

                <span className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 p-4 [transform:translateZ(30px)] sm:p-5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-white/12 text-mint-300 shadow-lg ring-1 ring-white/20 backdrop-blur-md transition group-hover:bg-mint-400 group-hover:text-midnight-950">
                    <IndustryIcon name={industry.icon} className="size-5" />
                  </span>
                  <span className="text-sm leading-snug font-semibold text-white drop-shadow sm:text-base">{industry.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Real 360° panoramas (cropped strips) that rotate behind the tiles; others pan a flat photo. */
const PANORAMA_STRIPS: Record<string, string> = {
  "hotels-resorts": "/industries-360/hotels-resorts.jpg",
  "restaurants-cafes": "/industries-360/restaurants-cafes.jpg",
  "wedding-venues": "/industries-360/wedding-venues.jpg",
  "real-estate": "/industries-360/real-estate.jpg",
  "retail-showrooms": "/industries-360/retail-showrooms.jpg",
  "education-institutions": "/industries-360/education-institutions.jpg",
};

function IndustryBackdrop({ slug, image, index }: { slug: string; image?: string; index: number }) {
  const strip = PANORAMA_STRIPS[slug];
  // Stagger so the tiles never move in sync.
  const delay = `-${(index * 7.3) % 60}s`;
  if (strip) {
    return (
      <span aria-hidden className="absolute inset-0 overflow-hidden">
        <span
          className="animate-pano-loop absolute inset-y-0 left-0 flex w-max motion-reduce:animate-none"
          style={{ animationDelay: delay }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative looping strip */}
          <img src={strip} alt="" loading="lazy" decoding="async" className="h-full w-auto max-w-none" />
          {/* eslint-disable-next-line @next/next/no-img-element -- second copy makes the loop seamless */}
          <img src={strip} alt="" loading="lazy" decoding="async" className="h-full w-auto max-w-none" />
        </span>
        <span className="absolute top-3 left-3 z-10 rounded-full bg-midnight-950/55 px-2 py-0.5 text-[11px] font-semibold text-white ring-1 ring-white/20 backdrop-blur">
          360°
        </span>
      </span>
    );
  }
  if (!image) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- decorative panning photo
    <img
      src={image}
      alt=""
      aria-hidden
      loading="lazy"
      decoding="async"
      className="animate-photo-slide absolute inset-y-0 left-0 h-full w-[143%] max-w-none object-cover motion-reduce:animate-none"
      style={{ animationDelay: delay }}
    />
  );
}
