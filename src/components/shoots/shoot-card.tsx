import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Box, MapPin } from "lucide-react";
import { IndustryIcon } from "@/components/industries/industry-visual";
import { getIndustry } from "@/content/industries";
import type { Shoot } from "@/lib/shoots";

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
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-midnight-900/6 transition hover:shadow-[var(--shadow-soft)]">
      <div className="relative aspect-[3/2] overflow-hidden">
        <ShootCover shoot={shoot} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw" />
        <span className="absolute top-3 left-3 rounded-full bg-mint-400 px-2.5 py-1 text-xs font-semibold text-midnight-950">
          Client project
        </span>
        {shoot.tour3dUrl && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-midnight-950/85 px-2.5 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
            <Box aria-hidden className="size-3.5 text-mint-300" /> 3D tour
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold tracking-wider text-mint-700 uppercase">
          {categoryLabel(shoot.category)}
        </p>
        <h3 className="mt-2 text-lg font-semibold text-ink-900">
          <Link href={`/work/${shoot.slug}`} className="after:absolute after:inset-0">
            {shoot.businessName}
          </Link>
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-500">
          <MapPin aria-hidden className="size-3.5" />
          {[shoot.area, shoot.city].filter(Boolean).join(", ")}
        </p>
        {shoot.summary && <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500">{shoot.summary}</p>}
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-mint-700">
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
