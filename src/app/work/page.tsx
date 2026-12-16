import type { Metadata } from "next";
import Link from "next/link";
import { Camera } from "lucide-react";
import { FinalCta } from "@/components/home/final-cta";
import { PanoramaExperience } from "@/components/panorama/panorama-experience";
import { ShootGrid, categoryLabel } from "@/components/shoots/shoot-card";
import { ButtonLink } from "@/components/ui/button";
import { industries } from "@/content/industries";
import { panoramaScenes } from "@/content/panoramas";
import { getPublishedShoots } from "@/lib/shoots";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our 360° Shoots in Delhi — Cafés, Gyms, Hostels & More",
  description:
    "Every space SpotVibe has shot in 360° for Google Maps: cafés, restaurants, gyms, hostels, salons and more. Watch each walkthrough and open its 360° view.",
  path: "/work",
});

export default async function WorkPage() {
  const shoots = await getPublishedShoots();
  const order = [...industries.map((i) => i.slug as string), "other"];
  const groups = order
    .map((category) => ({ category, items: shoots.filter((s) => s.category === category) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <section aria-labelledby="work-heading" className="bg-midnight-950 bg-orbit-grid text-white">
        <div className="container-page pt-16 pb-14 lg:pt-24 lg:pb-20">
          <p className="text-sm font-semibold tracking-wide text-mint-300">Our shoots</p>
          <h1 id="work-heading" className="mt-4 max-w-3xl text-5xl leading-[1.02] font-semibold tracking-tight sm:text-7xl">
            Real spaces. <span className="text-mint-300">In 360°.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            Every café, gym and space we&apos;ve put on Google Maps. Tap one to walk through it.
          </p>
          {groups.length > 1 && (
            <nav aria-label="Jump to a category" className="mt-8 flex flex-wrap gap-2">
              {groups.map((g) => (
                <Link
                  key={g.category}
                  href={`#${g.category}`}
                  className="rounded-full bg-white/8 px-4 py-2 text-sm font-medium ring-1 ring-white/15 hover:bg-white/15"
                >
                  {categoryLabel(g.category)} <span className="text-slate-400">{g.items.length}</span>
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      <section aria-label="All shoots" className="bg-mist-50 py-14 lg:py-20">
        <div className="container-page">
          {shoots.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-[1.5rem] bg-white p-10 text-center ring-1 ring-midnight-900/6">
              <Camera aria-hidden className="mx-auto size-10 text-mint-600" />
              <h2 className="mt-4 text-2xl font-semibold text-ink-900">Our first shoots are on the way</h2>
              <p className="mt-2 text-ink-500">Want your space to be one of them?</p>
              <ButtonLink href="/contact#enquiry" className="mt-6">
                Book a shoot
              </ButtonLink>
            </div>
          ) : groups.length > 1 ? (
            <div className="space-y-16">
              {groups.map((g) => (
                <section key={g.category} id={g.category} aria-labelledby={`${g.category}-heading`} className="scroll-mt-24">
                  <h2 id={`${g.category}-heading`} className="mb-6 text-2xl font-semibold text-ink-900">
                    {categoryLabel(g.category)}
                  </h2>
                  <ShootGrid shoots={g.items} />
                </section>
              ))}
            </div>
          ) : (
            <ShootGrid shoots={shoots} />
          )}
        </div>
      </section>

      {panoramaScenes.length > 0 && (
        <section id="sample-360" aria-labelledby="sample-heading" className="scroll-mt-20 bg-midnight-950 py-20 text-white lg:py-28">
          <div className="container-page">
            <h2 id="sample-heading" className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Try a 360° view yourself.
            </h2>
            <p className="mt-4 max-w-xl text-slate-300">
              Drag to look around these sample scenes. Your space can look like this on Google Maps.
            </p>
            <div className="mt-10">
              <PanoramaExperience scenes={panoramaScenes} />
            </div>
          </div>
        </section>
      )}

      <FinalCta />
      <JsonLd
        data={[
          itemListJsonLd({
            name: "SpotVibe 360° shoots",
            path: "/work",
            items: shoots.map((s) => ({ name: s.businessName, path: `/work/${s.slug}` })),
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shoots", path: "/work" },
          ]),
        ]}
      />
    </>
  );
}
