import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { siteShoots } from "@/content/work";

/**
 * Real shoots ("Our Work"): the ones kept in code (src/content/work.ts, with
 * their photos and videos in public/work/) plus rows in the Supabase `shoots`
 * table (supabase/shoots.sql). A Supabase row with the same slug wins. Add or edit rows in the Supabase dashboard;
 * only rows with published = true appear. Results are cached and refreshed
 * every few minutes, so new shoots show up without redeploying.
 */
export type Shoot = {
  slug: string;
  businessName: string;
  category: string;
  area: string | null;
  city: string;
  shootDate: string | null;
  summary: string | null;
  description: string | null;
  coverImageUrl: string | null;
  mapsUrl: string | null;
  mapsEmbedSrc: string | null;
  /** 3D walkthrough link (Insta360 / Ricoh tour share link). */
  tour3dUrl: string | null;
  instagramUrl: string | null;
  youtubeUrl: string | null;
  websiteUrl: string | null;
  /** Short walkthrough clips (vertical MP4s), each with a poster image. */
  videos: ShootVideo[];
  /** Equirectangular 360° photos from the shoot (faces blurred), shown in a drag-to-look viewer. */
  panoramas?: ShootPanorama[];
  /** Pinned shoots are listed first (before the newest-first order). */
  pinned?: boolean;
};

export type ShootVideo = { src: string; poster?: string; label?: string };
export type ShootPanorama = { src: string; label: string; defaultYaw?: number };

type ShootRow = {
  slug: string;
  business_name: string;
  category: string;
  area: string | null;
  city: string;
  shoot_date: string | null;
  summary: string | null;
  description: string | null;
  cover_image_url: string | null;
  maps_url: string | null;
  maps_embed_src: string | null;
  tour_3d_url: string | null;
  instagram_url: string | null;
  youtube_url: string | null;
  website_url: string | null;
};

const COLUMNS =
  "slug,business_name,category,area,city,shoot_date,summary,description,cover_image_url,maps_url,maps_embed_src,tour_3d_url,instagram_url,youtube_url,website_url";

/** Only http(s) links are used; anything else is dropped. */
function safeUrl(value: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/** https links only (embedded 3D tours must be served securely). */
function safeHttpsUrl(value: string | null) {
  const url = safeUrl(value);
  return url?.startsWith("https://") ? url : null;
}

/** Google Maps embeds only, so the page never frames another site. */
function safeMapsEmbed(value: string | null) {
  const url = safeUrl(value);
  if (!url) return null;
  const { hostname, pathname } = new URL(url);
  return hostname === "www.google.com" && pathname.startsWith("/maps/embed") ? url : null;
}

function toShoot(row: ShootRow): Shoot {
  return {
    slug: row.slug,
    businessName: row.business_name,
    category: row.category,
    area: row.area,
    city: row.city,
    shootDate: row.shoot_date,
    summary: row.summary,
    description: row.description,
    coverImageUrl: safeUrl(row.cover_image_url),
    mapsUrl: safeUrl(row.maps_url),
    mapsEmbedSrc: safeMapsEmbed(row.maps_embed_src),
    tour3dUrl: safeHttpsUrl(row.tour_3d_url),
    instagramUrl: safeUrl(row.instagram_url),
    youtubeUrl: safeUrl(row.youtube_url),
    websiteUrl: safeUrl(row.website_url),
    videos: [],
  };
}

/** All published shoots, newest first. Never throws; returns [] if Supabase isn't set up. */
export async function getPublishedShoots(): Promise<Shoot[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("shoots");

  const fromDb = await loadSupabaseShoots();
  const slugs = new Set(fromDb.map((s) => s.slug));
  const all = [...fromDb, ...siteShoots.filter((s) => !slugs.has(s.slug))];
  // Newest shoot first; shoots without a date go last.
  return all.sort(
    (a, b) =>
      Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || (b.shootDate ?? "").localeCompare(a.shootDate ?? ""),
  );
}

async function loadSupabaseShoots(): Promise<Shoot[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return [];
  const load = (columns: string) =>
    supabase
      .from("shoots")
      .select(columns)
      .eq("published", true)
      .order("sort_order", { ascending: false })
      .order("shoot_date", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false })
      .limit(500);

  let { data, error } = await load(COLUMNS);
  // Tables created before 3D tours existed have no tour_3d_url column yet; still show their shoots.
  if (error?.message.includes("tour_3d_url")) {
    ({ data, error } = await load(COLUMNS.replace("tour_3d_url,", "")));
  }
  if (error || !data) {
    console.error(`[shoots] Could not load shoots: ${error?.message ?? "no data"}`);
    return [];
  }
  return (data as unknown as Partial<ShootRow>[]).map((row) => toShoot({ tour_3d_url: null, ...row } as ShootRow));
}

export async function getShoot(slug: string) {
  const shoots = await getPublishedShoots();
  return shoots.find((s) => s.slug === slug) ?? null;
}

export async function getShootsByCategory(category: string) {
  const shoots = await getPublishedShoots();
  return shoots.filter((s) => s.category === category);
}
