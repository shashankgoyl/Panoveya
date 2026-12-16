import Link from "next/link";
import { IndustryIcon } from "@/components/industries/industry-visual";
import { industries } from "@/content/industries";

/** Compact grid of the spaces we shoot, each linking to its industry page. */
export function IndustriesStrip() {
  return (
    <section id="industries" aria-labelledby="industries-heading" className="bg-mist-50 py-20 lg:py-28">
      <div className="container-page">
        <h2 id="industries-heading" className="max-w-2xl text-3xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
          For every space people choose with their eyes.
        </h2>
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {industries.map((industry) => (
            <li key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group flex h-full flex-col gap-4 rounded-2xl bg-white p-5 ring-1 ring-midnight-900/6 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] hover:ring-mint-500/50"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-midnight-950 text-mint-300 transition group-hover:bg-mint-400 group-hover:text-midnight-950">
                  <IndustryIcon name={industry.icon} className="size-5" />
                </span>
                <span className="text-sm font-semibold text-ink-900">{industry.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
