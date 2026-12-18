import type { Metadata } from "next";
import { ShootPanoramas } from "@/components/shoots/shoot-panoramas";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Box, CalendarDays, Globe, MapPin, Move3d, PlayCircle, Camera } from "lucide-react";
import { FinalCta } from "@/components/home/final-cta";
import { PageHero, RelatedLinks } from "@/components/layout/page-hero";
import { ShootCover, ShootGrid, categoryLabel } from "@/components/shoots/shoot-card";
import { getIndustry } from "@/content/industries";
import { getPublishedShoots, getShoot } from "@/lib/shoots";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata, shootJsonLd } from "@/lib/seo";

const PLACEHOLDER = "__no-shoots-yet__";

export async function generateStaticParams() {
  const shoots = await getPublishedShoots();
  // Cache Components needs at least one entry at build time; the placeholder renders a 404.
  return shoots.length > 0 ? shoots.map((s) => ({ slug: s.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const shoot = await getShoot(slug);
  if (!shoot) return { title: "Shoot not found", robots: { index: false } };
  const place = [shoot.area, shoot.city].filter(Boolean).join(", ");
  return pageMetadata({
    title: `${shoot.businessName}, ${place} — 360° Shoot`,
    description:
      shoot.summary ??
      `See ${shoot.businessName} in ${place} in 360°. Shot by SpotVibe for Google Maps.`,
    path: `/work/${shoot.slug}`,
  });
}

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

export default async function ShootPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const shoot = await getShoot(slug);
  if (!shoot) notFound();

  const path = `/work/${shoot.slug}`;
  const industry = getIndustry(shoot.category);
  const place = [shoot.area, shoot.city].filter(Boolean).join(", ");
  const more = (await getPublishedShoots())
    .filter((s) => s.slug !== shoot.slug && s.category === shoot.category)
    .slice(0, 3);

  const links = [
    shoot.mapsUrl && { href: shoot.mapsUrl, label: "Open 360° on Google Maps", icon: Move3d, primary: true },
    shoot.tour3dUrl && { href: shoot.tour3dUrl, label: "Open 3D tour", icon: Box, primary: !shoot.mapsUrl },
    shoot.instagramUrl && { href: shoot.instagramUrl, label: "Watch on Instagram", icon: Camera },
    shoot.youtubeUrl && { href: shoot.youtubeUrl, label: "Watch on YouTube", icon: PlayCircle },
    shoot.websiteUrl && { href: shoot.websiteUrl, label: "Visit their website", icon: Globe },
  ].filter(Boolean) as { href: string; label: string; icon: typeof Globe; primary?: boolean }[];

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/work" },
          { name: shoot.businessName, path },
        ]}
        eyebrow={categoryLabel(shoot.category)}
        title={shoot.businessName}
        intro={shoot.summary ?? undefined}
        aside={
          <figure className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] ring-1 ring-white/15">
            <ShootCover shoot={shoot} priority sizes="(min-width: 1024px) 38vw, 100vw" />
          </figure>
        }
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
          {place && (
            <li className="flex items-center gap-1.5">
              <MapPin aria-hidden className="size-4 text-mint-300" /> {place}
            </li>
          )}
          {shoot.shootDate && (
            <li className="flex items-center gap-1.5">
              <CalendarDays aria-hidden className="size-4 text-mint-300" /> Shot in {formatDate(shoot.shootDate)}
            </li>
          )}
        </ul>
      </PageHero>

      <div className="bg-mist-50 py-16 lg:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_20rem]">
          <article className="min-w-0 space-y-10">
            {shoot.panoramas && shoot.panoramas.length > 0 && (
              <section aria-labelledby="pano-360">
                <h2 id="pano-360" className="mb-4 text-2xl font-semibold text-ink-900">
                  Look around in 360°
                </h2>
                <ShootPanoramas businessName={shoot.businessName} panoramas={shoot.panoramas} />
              </section>
            )}

            {shoot.videos.length > 0 && (
              <section aria-labelledby="videos">
                <h2 id="videos" className="mb-4 text-2xl font-semibold text-ink-900">
                  See the space
                </h2>
                <div className="grid grid-cols-2 gap-4 sm:max-w-xl">
                  {shoot.videos.map((v) => (
                    <figure key={v.src} className="min-w-0">
                      <video
                        src={v.src}
                        poster={v.poster}
                        controls
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label={`${shoot.businessName}: ${v.label ?? "walkthrough video"}`}
                        className="aspect-[9/16] w-full rounded-[var(--radius-card)] bg-midnight-900 object-cover ring-1 ring-midnight-900/10"
                      />
                      {v.label && <figcaption className="mt-2 text-sm text-ink-500">{v.label}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {shoot.tour3dUrl && (
              <section aria-labelledby="view-3d">
                <h2 id="view-3d" className="mb-4 text-2xl font-semibold text-ink-900">
                  Walk through in 3D
                </h2>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-midnight-900 ring-1 ring-midnight-900/10">
                  <iframe
                    src={shoot.tour3dUrl}
                    title={`${shoot.businessName} 3D virtual tour`}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="fullscreen; gyroscope; accelerometer; xr-spatial-tracking"
                    allowFullScreen
                    sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation"
                    className="absolute inset-0 size-full border-0"
                  />
                </div>
                <p className="mt-2 text-sm text-ink-500">
                  Drag to look around and tap the arrows to move. Not loading?{" "}
                  <a href={shoot.tour3dUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-mint-700 underline">
                    Open the 3D tour in a new tab
                  </a>
                  .
                </p>
              </section>
            )}

            {shoot.mapsEmbedSrc && (
              <section aria-labelledby="view-360">
                <h2 id="view-360" className="mb-4 text-2xl font-semibold text-ink-900">
                  Look around in 360°
                </h2>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-midnight-900 ring-1 ring-midnight-900/10">
                  <iframe
                    src={shoot.mapsEmbedSrc}
                    title={`${shoot.businessName} on Google Maps`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="absolute inset-0 size-full border-0"
                  />
                </div>
                <p className="mt-2 text-xs text-ink-500">Map and imagery © Google.</p>
              </section>
            )}

            {links.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      l.primary
                        ? "inline-flex h-12 items-center gap-2 rounded-full bg-mint-400 px-6 font-semibold text-midnight-950 hover:bg-mint-300"
                        : "inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 font-semibold text-ink-900 ring-1 ring-midnight-900/10 hover:ring-mint-600"
                    }
                  >
                    <l.icon aria-hidden className="size-5" /> {l.label}
                  </a>
                ))}
              </div>
            )}

            {shoot.description && (
              <section aria-labelledby="about-shoot" className="rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-midnight-900/6">
                <h2 id="about-shoot" className="text-2xl font-semibold text-ink-900">
                  About this shoot
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed whitespace-pre-line text-ink-700">
                  {shoot.description}
                </div>
              </section>
            )}

            {more.length > 0 && (
              <section aria-labelledby="more-shoots">
                <h2 id="more-shoots" className="mb-6 text-2xl font-semibold text-ink-900">
                  More {categoryLabel(shoot.category).toLowerCase()} we&apos;ve shot
                </h2>
                <ShootGrid shoots={more} />
              </section>
            )}
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[var(--radius-card)] bg-midnight-900 p-6 text-white">
              <p className="font-semibold">Want this for your business?</p>
              <p className="mt-2 text-sm text-slate-300">
                We&apos;ll shoot your space in 360° and put it on Google Maps.
              </p>
              <Link
                href="/contact#enquiry"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-mint-300 hover:text-mint-200"
              >
                Get a free quote <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
            <RelatedLinks
              title="Learn more"
              links={[
                { label: "All our shoots", href: "/work" },
                ...(industry ? [{ label: `360° tours for ${industry.name.toLowerCase()}`, href: `/industries/${industry.slug}` }] : []),
                { label: "Google Maps virtual tours", href: "/services/google-maps-virtual-tours" },
              ]}
            />
          </aside>
        </div>
      </div>
      <FinalCta />
      <JsonLd
        data={shootJsonLd({
          businessName: shoot.businessName,
          path,
          description: shoot.summary ?? `${shoot.businessName} in ${place}, shot in 360° by SpotVibe.`,
          locality: shoot.area,
          city: shoot.city,
          date: shoot.shootDate,
          image: shoot.coverImageUrl,
          mapsUrl: shoot.mapsUrl,
          videos: shoot.videos,
          panoramas: shoot.panoramas,
        })}
      />
    </>
  );
}
