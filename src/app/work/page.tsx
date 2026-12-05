import type { Metadata } from "next";
import Link from "next/link";
import { Camera } from "lucide-react";
import { FinalCta } from "@/components/home/final-cta";
import { PageHero } from "@/components/layout/page-hero";
import { ShootGrid, categoryLabel } from "@/components/shoots/shoot-card";
import { ButtonLink } from "@/components/ui/button";
import { industries } from "@/content/industries";
import { getPublishedShoots } from "@/lib/shoots";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: 360° Shoots",
  description:
    "Cafés, gyms, hostels, salons and other businesses SpotVibe has shot in 360° for Google Maps. See each space and open its 360° view.",
  path: "/work",
});

export default async function WorkPage() {
  const shoots = await getPublishedShoots();

  // Group by category, in the same order as the industries list ("Other" last).
  const order = [...industries.map((i) => i.slug as string), "other"];
  const groups = order
    .map((category) => ({ category, items: shoots.filter((s) => s.category === category) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/work" },
        ]}
        eyebrow="Our work"
        title="Spaces we've shot in 360°"
        intro="Real businesses whose spaces customers can now explore on Google Maps. Open any shoot to see the space and its 360° view."
      />

      <section className="bg-mist-50 py-16 lg:py-24">
        <div className="container-page">
          {shoots.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-[var(--radius-card)] bg-white p-10 text-center ring-1 ring-midnight-900/6">
              <Camera aria-hidden className="mx-auto size-10 text-mint-600" />
              <h2 className="mt-4 text-2xl font-semibold text-ink-900">Our first shoots are on the way</h2>
              <p className="mt-2 text-ink-500">
                We&apos;re photographing our first cafés and businesses in Delhi. Want yours to be one of them?
              </p>
              <ButtonLink href="/contact#enquiry" className="mt-6">
                Book a shoot
              </ButtonLink>
            </div>
          ) : (
            <>
              {groups.length > 1 && (
                <nav aria-label="Jump to a category" className="mb-12 flex flex-wrap gap-2">
                  {groups.map((g) => (
                    <Link
                      key={g.category}
                      href={`#${g.category}`}
                      className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-900 ring-1 ring-midnight-900/10 hover:ring-mint-600"
                    >
                      {categoryLabel(g.category)} <span className="text-ink-500">({g.items.length})</span>
                    </Link>
                  ))}
                </nav>
              )}
              <div className="space-y-16">
                {groups.map((g) => (
                  <section key={g.category} id={g.category} aria-labelledby={`${g.category}-heading`}>
                    <h2 id={`${g.category}-heading`} className="mb-6 text-2xl font-semibold text-ink-900">
                      {categoryLabel(g.category)}
                    </h2>
                    <ShootGrid shoots={g.items} />
                  </section>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
