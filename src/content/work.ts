import type { Shoot } from "@/lib/shoots";

/**
 * Shoots kept in the code, with their photos and videos in public/work/<slug>/.
 * They appear on /work, on their industry page and on the homepage together
 * with any shoots added in Supabase. Newest first is handled automatically.
 */
export const siteShoots: Shoot[] = [
  {
    slug: "roaffees-coffee-house",
    businessName: "Roaffees Coffee House",
    category: "restaurants-cafes",
    area: "Majnu-ka-tilla",
    city: "New Delhi",
    shootDate: "2026-12-15",
    summary:
      "A cosy coffee house near Majnu-ka-tilla, shot in 360° so customers can look around before they visit.",
    description:
      "Roaffees Coffee House sits in New Aruna Colony, near Majnu-ka-tilla. We shot the whole space in 360°: the coffee counter with its espresso machine and backlit shelves, the warm textured walls with framed photos and brass lamps, the round lit mirror and the glass display shelves by the entrance.\n\nThe 360° view helps people searching on Google Maps see the café's cosy, warm feel before they walk in.",
    coverImageUrl: "/work/roaffees-coffee-house/cover.jpg",
    mapsUrl: "https://maps.app.goo.gl/T4gMBuidBmJKZL1t6",
    mapsEmbedSrc: null,
    tour3dUrl: null,
    instagramUrl: null,
    youtubeUrl: null,
    websiteUrl: null,
    videos: [
      {
        src: "/work/roaffees-coffee-house/clip-2.mp4",
        poster: "/work/roaffees-coffee-house/clip-2.jpg",
        label: "Coffee counter and lamps",
      },
      {
        src: "/work/roaffees-coffee-house/clip-1.mp4",
        poster: "/work/roaffees-coffee-house/clip-1.jpg",
        label: "Seating area in 360°",
      },
    ],
  },
];
