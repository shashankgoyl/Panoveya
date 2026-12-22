import type { MetadataRoute } from "next";
import { industries } from "@/content/industries";
import { articles } from "@/content/insights";
import { servicePages } from "@/content/services";
import { areas } from "@/content/areas";
import { samplePanoramas } from "@/content/samples";
import { absoluteUrl } from "@/content/site";
import { team } from "@/content/team";
import { getPublishedShoots } from "@/lib/shoots";

/** Generated from the content files, so new services, industries and articles appear automatically. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const shoots = await getPublishedShoots();
  const staticPages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/industries", priority: 0.9 },
    { path: "/work", priority: 0.8 },
    { path: "/team", priority: 0.6 },
    { path: "/contact", priority: 0.9 },
    { path: "/photographer-network", priority: 0.8 },
    { path: "/volunteer", priority: 0.7 },
    { path: "/partners", priority: 0.7 },
    { path: "/free-listing-check", priority: 0.8 },
    { path: "/areas", priority: 0.8 },
    ...areas.map((a) => ({ path: `/areas/${a.slug}`, priority: 0.85 })),
    { path: "/about", priority: 0.6 },
    { path: "/insights", priority: 0.7 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];

  const pageImages: Record<string, string[]> = {
    "/": samplePanoramas.map((p) => absoluteUrl(p.src)),
    "/team": team.flatMap((m) => (m.photo ? [absoluteUrl(m.photo)] : [])),
  };

  return [
    ...staticPages.map((p) => ({
      url: absoluteUrl(p.path),
      changeFrequency: "monthly" as const,
      priority: p.priority,
      ...(pageImages[p.path] ? { images: pageImages[p.path] } : {}),
    })),
    ...servicePages.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...industries.map((i) => ({
      url: absoluteUrl(`/industries/${i.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.85,
      ...(i.image ? { images: [absoluteUrl(i.image.src)] } : {}),
    })),
    ...articles.map((a) => ({
      url: absoluteUrl(`/insights/${a.slug}`),
      lastModified: a.updated ?? a.published,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...shoots.map((s) => ({
      url: absoluteUrl(`/work/${s.slug}`),
      images: [s.coverImageUrl, ...(s.panoramas ?? []).map((p) => p.src)]
        .filter((u): u is string => Boolean(u))
        .map((u) => (u.startsWith("http") ? u : absoluteUrl(u))),
      ...(s.shootDate ? { lastModified: s.shootDate } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
