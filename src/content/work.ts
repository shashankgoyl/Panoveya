import type { Shoot } from "@/lib/shoots";

/**
 * Shoots kept in the code, with their photos and videos in public/work/<slug>/.
 * They appear on /work, on their industry page and on the homepage together
 * with any shoots added in Supabase. Newest first is handled automatically.
 */
export const siteShoots: Shoot[] = [
  {
    slug: "the-darzi-bar-kitchen",
    businessName: "The Darzi Bar & Kitchen",
    category: "restaurants-cafes",
    area: "Connaught Place",
    city: "New Delhi",
    shootDate: "2026-12-18",
    summary:
      "A neon-lit bar and kitchen in the Connaught Place colonnade, shot in 360° from the lit-up entrance to the bar and the stage.",
    description:
      "The Darzi Bar & Kitchen (द डार्ज़ी बार & किचन) sits in the Connaught Place colonnade, New Delhi. We shot four 360° spots: the entrance with its fairy lights and marigold garlands, the bar lounge, the backlit bar counter with its shelves and beer taps, and the main dining floor with the stage, neon signs and the \"Screw it, let's do it!\" wall.\n\nThe 360° view lets people searching on Google Maps see the vibe, the bar and the seating before they plan a night out.",
    coverImageUrl: "/work/the-darzi-bar-kitchen/cover.jpg",
    mapsUrl: "https://maps.app.goo.gl/EsoN8gKq3tPC5QLz6",
    mapsEmbedSrc: null,
    tour3dUrl: null,
    instagramUrl: null,
    youtubeUrl: null,
    websiteUrl: null,
    videos: [],
    panoramas: [
      { src: "/work/the-darzi-bar-kitchen/pano-entrance.jpg", label: "Entrance", defaultYaw: 2 },
      { src: "/work/the-darzi-bar-kitchen/pano-bar-lounge.jpg", label: "Bar lounge", defaultYaw: -26 },
      { src: "/work/the-darzi-bar-kitchen/pano-bar-counter.jpg", label: "Bar counter", defaultYaw: -5 },
      { src: "/work/the-darzi-bar-kitchen/pano-dining-stage.jpg", label: "Dining & stage", defaultYaw: 20 },
    ],
  },
  {
    slug: "the-ice-cream-house-cp",
    businessName: "The Ice Cream House",
    category: "restaurants-cafes",
    area: "Connaught Place",
    city: "New Delhi",
    shootDate: "2026-12-18",
    summary:
      "A bright ice cream parlour in the Connaught Place colonnade, shot in 360° from the storefront to the rainbow-arched scoop counter.",
    description:
      "The Ice Cream House sits under the colonnade at @22 in Connaught Place, New Delhi. We shot four 360° spots: the storefront with its glowing signs, the seating area with its wooden slatted ceiling and rattan lamps, the café floor with its patterned tiles, and the scoop counter with its rainbow arches, gelato display and waffle station.\n\nThe 360° view lets people searching on Google Maps see the flavours on display, the seating and the colourful interiors before they walk in.",
    coverImageUrl: "/work/the-ice-cream-house-cp/cover.jpg",
    mapsUrl: "https://maps.app.goo.gl/1cc8KVaF9ap8MHbB7",
    mapsEmbedSrc: null,
    tour3dUrl: null,
    instagramUrl: null,
    youtubeUrl: null,
    websiteUrl: null,
    videos: [],
    panoramas: [
      { src: "/work/the-ice-cream-house-cp/pano-storefront.jpg", label: "Storefront", defaultYaw: -3 },
      { src: "/work/the-ice-cream-house-cp/pano-counter.jpg", label: "Scoop counter", defaultYaw: 79 },
      { src: "/work/the-ice-cream-house-cp/pano-seating.jpg", label: "Seating area", defaultYaw: -26 },
      { src: "/work/the-ice-cream-house-cp/pano-cafe-floor.jpg", label: "Café floor", defaultYaw: 58 },
    ],
  },
  {
    slug: "pishori-dhaba",
    businessName: "Pishori Dhaba",
    category: "restaurants-cafes",
    area: "Connaught Place",
    city: "New Delhi",
    shootDate: "2026-12-18",
    summary:
      "A North Indian dhaba in the Connaught Place colonnade, shot in 360° from the lit-up entrance to the private dining room upstairs.",
    description:
      "Pishori Dhaba, a unit by Gauri Palika Bazar Wale, sits under the white colonnades of Connaught Place, New Delhi. We shot six 360° spots: the street-side view from the colonnade, the carved wooden entrance with its fairy lights, the ground-floor seating by the stairs, the long upstairs dining hall with herringbone floors and cane chairs, and the private dining room.\n\nThe 360° view lets people searching on Google Maps see how the dhaba looks inside, how much seating there is and that there's a private room for groups, before they walk in.",
    coverImageUrl: "/work/pishori-dhaba/cover.jpg",
    mapsUrl: "https://maps.app.goo.gl/DLptAqq1a7V54cpU8",
    mapsEmbedSrc: null,
    tour3dUrl: null,
    instagramUrl: null,
    youtubeUrl: null,
    websiteUrl: null,
    videos: [],
    panoramas: [
      { src: "/work/pishori-dhaba/pano-entrance.jpg", label: "Entrance", defaultYaw: -9 },
      { src: "/work/pishori-dhaba/pano-ground-floor.jpg", label: "Ground floor", defaultYaw: 20 },
      { src: "/work/pishori-dhaba/pano-dining-hall.jpg", label: "Dining hall", defaultYaw: 0 },
      { src: "/work/pishori-dhaba/pano-upstairs.jpg", label: "Upstairs", defaultYaw: -40 },
      { src: "/work/pishori-dhaba/pano-private-dining.jpg", label: "Private dining", defaultYaw: 0 },
      { src: "/work/pishori-dhaba/pano-street.jpg", label: "Colonnade view", defaultYaw: -134 },
    ],
  },
  {
    slug: "moets-civil-lines",
    businessName: "Moets Civil Lines",
    category: "restaurants-cafes",
    area: "Civil Lines",
    city: "New Delhi",
    shootDate: "2026-12-18",
    summary:
      "A classic Civil Lines restaurant with black-and-white checkered floors, shot in 360° from the street front to the window tables.",
    description:
      "Moets Civil Lines (मोट्स सिविल लाइंस) is a long-running North Indian and Chinese restaurant in Civil Lines, New Delhi. We shot four 360° spots: the storefront and parking outside, the entrance with its bamboo screens, the main dining room with leather banquettes and the checkered marble floor, and the window seating.\n\nThe 360° view lets people searching on Google Maps see the dining room, the seating and the parking out front before they plan a visit.",
    coverImageUrl: "/work/moets-civil-lines/cover.jpg",
    mapsUrl: "https://maps.app.goo.gl/BKLYBugHRvFv36dv8",
    mapsEmbedSrc: null,
    tour3dUrl: null,
    instagramUrl: null,
    youtubeUrl: null,
    websiteUrl: null,
    videos: [],
    panoramas: [
      { src: "/work/moets-civil-lines/pano-dining-entrance.jpg", label: "Entrance", defaultYaw: 50 },
      { src: "/work/moets-civil-lines/pano-dining-room.jpg", label: "Dining room", defaultYaw: -26 },
      { src: "/work/moets-civil-lines/pano-window-seating.jpg", label: "Window seating", defaultYaw: 28 },
      { src: "/work/moets-civil-lines/pano-street.jpg", label: "Storefront", defaultYaw: 172 },
    ],
  },
  {
    slug: "grata-bakehouse",
    businessName: "Grata Bakehouse",
    category: "restaurants-cafes",
    area: "DLF Galleria Market, Sector 28",
    city: "Gurugram",
    shootDate: "2026-12-18",
    summary:
      "A purple-fronted bakehouse café in DLF Galleria Market, Gurugram, shot in 360° from the terrace to the upstairs seating.",
    description:
      "Grata Bakehouse (ग्रता बेकहाउस) is a bakery café on the first floor of DLF Galleria Market in Sector 28, Gurugram, known for scrolls, coffee, sandwiches, focaccia, cheesecakes and tarts. We shot five 360° spots: the outdoor terrace with its purple storefront, the main café floor, the bakery counter and display, the upstairs seating and the mezzanine overlooking the café.\n\nThe 360° view lets people searching on Google Maps step inside, see the seating, the bakes on display and the cosy pastel interiors before they visit.",
    coverImageUrl: "/work/grata-bakehouse/cover.jpg",
    mapsUrl: "https://maps.app.goo.gl/akPdC89jFGpjKuFT7",
    mapsEmbedSrc: null,
    tour3dUrl: null,
    instagramUrl: null,
    youtubeUrl: null,
    websiteUrl: null,
    videos: [],
    panoramas: [
      { src: "/work/grata-bakehouse/pano-terrace.jpg", label: "Terrace & storefront", defaultYaw: -52 },
      { src: "/work/grata-bakehouse/pano-cafe.jpg", label: "Café floor", defaultYaw: 0 },
      { src: "/work/grata-bakehouse/pano-counter.jpg", label: "Bakery counter", defaultYaw: -20 },
      { src: "/work/grata-bakehouse/pano-upstairs.jpg", label: "Upstairs seating", defaultYaw: 0 },
      { src: "/work/grata-bakehouse/pano-mezzanine.jpg", label: "Mezzanine view", defaultYaw: 0 },
    ],
  },
  {
    slug: "roaffees-coffee-house",
    pinned: true,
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
