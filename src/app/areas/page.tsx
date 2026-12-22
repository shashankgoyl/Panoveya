import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { FinalCta } from "@/components/home/final-cta";
import { PageHero } from "@/components/layout/page-hero";
import { areas } from "@/content/areas";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Areas We Shoot: 360° Google Maps Tours Across Delhi NCR",
  description:
    "SpotVibe shoots 360° Google Maps virtual tours across Delhi NCR: Connaught Place, Old Rajinder Nagar, Majnu-ka-tilla, Civil Lines, Gurugram and more.",
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Areas", path: "/areas" },
        ]}
        eyebrow="Areas"
        title="Where We Shoot."
        intro="We shoot 360° Google Maps views across Delhi NCR. Pick your area to see our local shoots and how a 360° view helps businesses there."
      />
      <section className="bg-mist-50 py-16 lg:py-24">
        <div className="container-page">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/areas/${a.slug}`}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-midnight-900/6 transition hover:-translate-y-0.5 hover:ring-mint-500"
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-mint-700">
                    <MapPin aria-hidden className="size-4" /> {a.city}
                  </span>
                  <span className="mt-2 text-xl font-semibold text-ink-900">{a.name}</span>
                  <span className="mt-2 flex-1 text-sm text-ink-500">{a.intro}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900 group-hover:text-mint-700">
                    See {a.name} <ArrowRight aria-hidden className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-ink-500">
            Your area isn&apos;t listed? We shoot all over Delhi NCR, and anywhere in India through our 360° camera network.{" "}
            <Link href="/contact" className="font-semibold text-mint-700 underline underline-offset-4">
              Message us
            </Link>
            .
          </p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
