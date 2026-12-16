import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Box, MapPin } from "lucide-react";
import { IndustryIcon } from "@/components/industries/industry-visual";
import { getIndustry } from "@/content/industries";
import type { Shoot } from "@/lib/shoots";
import { ShootVideoPreview } from "./shoot-video-preview";

export function categoryLabel(category: string) {
  return getIndustry(category)?.name ?? "Other";
}

/** Supabase Storage images are optimised by next/image; any other host is shown as-is. */
function isSupabaseImage(url: string) {
  try {
    const { hostname, pathname } = new URL(url);
    return hostname.endsWith(".supabase.co") && pathname.startsWith("/storage/v1/object/public/");
  } catch {
    return false;
  }
}

export function ShootCover({
  shoot,
  sizes,
  priority,
}: {
  shoot: Shoot;
  sizes: string;
  priority?: boolean;
}) {
  const alt = `${shoot.businessName}${shoot.area ? `, ${shoot.area}` : ""} — 360° shoot by SpotVibe`;
  if (shoot.coverImageUrl && (shoot.coverImageUrl.startsWith("/") || isSupabaseImage(shoot.coverImageUrl))) {
    return (
      <Image src={shoot.coverImageUrl} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    );
  }
  if (shoot.coverImageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- image hosted outside Supabase
      <img
        src={shoot.coverImageUrl}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className="absolute inset-0 size-full object-cover"
      />
    );
  }
  const industry = getIndustry(shoot.category);
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center bg-midnight-900 bg-orbit-grid">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-mint-400/15 ring-1 ring-mint-400/40">
        {industry ? (
          <IndustryIcon name={industry.icon} className="size-8 text-mint-300" />
        ) : (
          <MapPin className="size-8 text-mint-300" />
        )}
      </div>
    </div>
  );
}

export function ShootCard({ shoot }: { shoot: Shoot }) {
  const video = shoot.videos[0];
  const place = [shoot.area, shoot.city].filter(Boolean).join(", ");
  return (
    <article className="group relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-midnight-900 text-white ring-1 ring-midnight-900/10">
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
        <ShootCover shoot={shoot} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw" />
        {video && <ShootVideoPreview src={video.src} poster={video.poster} />}
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-midnight-950/95 via-midnight-950/25 to-transparent" />
      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-mint-400 px-2.5 py-1 text-xs font-semibold text-midnight-950">
          {categoryLabel(shoot.category)}
        </span>
        {shoot.tour3dUrl && (
          <span className="inline-flex items-center gap-1 rounded-full bg-midnight-950/70 px-2.5 py-1 text-xs font-semibold ring-1 ring-white/20 backdrop-blur">
            <Box aria-hidden className="size-3.5 text-mint-300" /> 3D tour
          </span>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="text-2xl font-semibold tracking-tight">
          <Link href={`/work/${shoot.slug}`} className="after:absolute after:inset-0">
            {shoot.businessName}
          </Link>
        </h3>
        {place && (
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-300">
            <MapPin aria-hidden className="size-3.5 text-mint-300" />
            {place}
          </p>
        )}
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-mint-300">
          View shoot <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}

export function ShootGrid({ shoots }: { shoots: Shoot[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {shoots.map((s) => (
        <li key={s.slug}>
          <ShootCard shoot={s} />
        </li>
      ))}
    </ul>
  );
}
