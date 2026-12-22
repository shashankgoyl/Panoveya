import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MapPin, SearchCheck } from "lucide-react";
import { FaqList } from "@/components/home/faq-section";
import { FinalCta } from "@/components/home/final-cta";
import { PageHero, RelatedLinks } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { ShootGrid } from "@/components/shoots/shoot-card";
import { ButtonLink } from "@/components/ui/button";
import { areas, getArea, type Area } from "@/content/areas";
import { getPublishedShoots, type Shoot } from "@/lib/shoots";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  return pageMetadata({ title: area.metaTitle, description: area.metaDescription, path: `/areas/${area.slug}` });
}

function shootsIn(area: Area, shoots: Shoot[]) {
  return shoots.filter((s) => {
    const where = `${s.area ?? ""} ${s.city ?? ""}`.toLowerCase();
    return area.matchAreas.some((m) => where.includes(m));
  });
}

export default async function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();
  const shoots = shootsIn(area, await getPublishedShoots());
  const cover = shoots.find((s) => s.coverImageUrl);
  const path = `/areas/${area.slug}`;
  const others = areas.filter((a) => a.slug !== area.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Areas", path: "/areas" },
          { name: area.name, path },
        ]}
        eyebrow={`${area.name}, ${area.city}`}
        title={area.headline}
        intro={area.intro}
        aside={
          cover?.coverImageUrl ? (
            <figure className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] ring-1 ring-white/15">
              <Image
                src={cover.coverImageUrl}
                alt={`${cover.businessName}, ${area.name}: shot in 360° by SpotVibe`}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight-950/90 to-transparent p-4 text-sm font-semibold text-white">
                {cover.businessName} · shot by SpotVibe
              </figcaption>
            </figure>
          ) : undefined
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact#enquiry" size="lg">
            Book a shoot in {area.name} <ArrowRight aria-hidden />
          </ButtonLink>
          <ButtonLink href="/free-listing-check" size="lg" variant="ghostLight">
            Free listing check
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-mist-50 py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_20rem]">
          <div className="min-w-0 space-y-14">
            <section aria-labelledby="why-heading">
              <h2 id="why-heading" className="text-3xl font-semibold text-ink-900">
                Why a 360° view matters in {area.name}
              </h2>
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-500">{area.whyItMatters}</p>
            </section>

            {shoots.length > 0 && (
              <section aria-labelledby="area-shoots">
                <h2 id="area-shoots" className="mb-6 text-3xl font-semibold text-ink-900">
                  Our shoots in {area.name}
                </h2>
                <ShootGrid shoots={shoots.slice(0, 6)} />
              </section>
            )}

            <section aria-labelledby="kinds-heading">
              <h2 id="kinds-heading" className="text-3xl font-semibold text-ink-900">
                Businesses we shoot in {area.name}
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {area.businessKinds.map((k) => (
                  <li key={k} className="flex items-center gap-3 rounded-xl bg-white p-4 font-medium text-ink-900 ring-1 ring-midnight-900/6">
                    <Check aria-hidden className="size-5 shrink-0 text-mint-600" /> {k}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-center gap-2 text-sm text-ink-500">
                <MapPin aria-hidden className="size-4 text-mint-600" /> We also shoot nearby: {area.nearby.join(", ")}.
              </p>
            </section>

            <section
              aria-labelledby="check-heading"
              className="rounded-[1.5rem] bg-midnight-950 p-7 text-white ring-2 ring-mint-400 sm:p-10"
            >
              <h2 id="check-heading" className="flex items-center gap-3 text-2xl font-semibold">
                <SearchCheck aria-hidden className="size-6 text-mint-300" /> Not sure yet? Get a free listing check.
              </h2>
              <p className="mt-3 max-w-2xl text-slate-300">
                Send us your Google Maps link and we&apos;ll WhatsApp you what your listing shows today and the 3 changes that would
                help most. Free, within 24 hours.
              </p>
              <Link
                href="/free-listing-check"
                className="mt-6 inline-flex h-11 items-center rounded-full bg-mint-400 px-5 text-sm font-semibold text-midnight-950 hover:bg-mint-300"
              >
                Check my listing for free
              </Link>
            </section>

            <section aria-labelledby="area-faq">
              <h2 id="area-faq" className="mb-6 text-3xl font-semibold text-ink-900">
                {area.name} FAQs
              </h2>
              <FaqList items={area.faqs} />
            </section>
          </div>

          <aside className="space-y-6">
            <RelatedLinks
              title="Other areas"
              links={others.map((a) => ({ label: `360° tours in ${a.name}`, href: `/areas/${a.slug}` }))}
            />
            <RelatedLinks
              title="More"
              links={[
                { label: "Pricing", href: "/#pricing" },
                { label: "All our shoots", href: "/work" },
                { label: "Industries we shoot", href: "/industries" },
              ]}
            />
          </aside>
        </div>
      </section>

      <FinalCta />
      <JsonLd
        data={[
          serviceJsonLd({
            name: `360° Google Maps virtual tours in ${area.name}`,
            description: area.metaDescription,
            path,
            serviceType: "360° virtual tour photography for Google Maps",
            areaServed: { name: area.name, city: area.city },
            image: cover?.coverImageUrl ?? undefined,
          }),
          faqJsonLd(area.faqs),
        ]}
      />
    </>
  );
}
