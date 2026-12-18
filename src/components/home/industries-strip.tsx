import Image from "next/image";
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
          {industries.map((industry) => (
            <li key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-midnight-950 shadow-[0_1px_2px_rgb(4_10_23/0.12),0_12px_28px_-10px_rgb(4_10_23/0.45)] ring-1 ring-midnight-900/10 transition duration-500 ease-out [transform-style:preserve-3d] hover:shadow-[0_2px_4px_rgb(4_10_23/0.15),0_28px_50px_-14px_rgb(4_10_23/0.6)] hover:[transform:translateY(-6px)_rotateX(6deg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint-500"
              >
                {industry.image && (
                  <Image
                    src={industry.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                    placeholder="blur"
                    className="object-cover transition duration-700 ease-out group-hover:scale-110"
                  />
                )}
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
