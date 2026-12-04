import type { StaticImageData } from "next/image";
import banquetBalcony from "@/assets/images/banquet-hall-balcony.jpg";
import banquetBalconyNight from "@/assets/images/banquet-hall-balcony-night.jpg";
import cafeCorner from "@/assets/images/cafe-corner.jpg";
import cafeCornerNight from "@/assets/images/cafe-corner-night.jpg";
import eventStage from "@/assets/images/event-hall-stage.jpg";
import eventStageNight from "@/assets/images/event-hall-stage-night.jpg";
import garden from "@/assets/images/garden-courtyard.jpg";
import gardenNight from "@/assets/images/garden-courtyard-night.jpg";
import loft from "@/assets/images/heritage-loft.jpg";
import loftNight from "@/assets/images/heritage-loft-night.jpg";
import waterfront from "@/assets/images/waterfront-architecture.jpg";
import waterfrontNight from "@/assets/images/waterfront-architecture-night.jpg";

/** Shared note: the demo night views are edits, not real after-dark captures. */
const SIMULATED_NIGHT_NOTE =
  "Night views in this demo are simulated lighting edits of the daytime panoramas. For clients we shoot a real second capture after dark from the same spot.";

/**
 * 360° scenes available to the interactive viewer.
 *
 * Each `src` MUST be a genuine equirectangular (2:1) panorama in /public/panoramas.
 * Ordinary photos will look distorted and must never be listed here.
 *
 * The sample scenes below are CC0 panoramas from Poly Haven (polyhaven.com),
 * tonemapped for the web. They are concept demos, not SpotVibe client work.
 * Replace or extend them with your own captures — if the list is empty,
 * the site shows a configuration fallback instead of a viewer.
 */
export type PanoramaHotspot = {
  id: string;
  /** Horizontal angle in degrees: 0 = centre of the image, positive = right. */
  yaw: number;
  /** Vertical angle in degrees: 0 = horizon, positive = up. */
  pitch: number;
  title: string;
  body: string;
};

/**
 * Optional second capture of the same space in different lighting, e.g. a
 * night or low-light shoot. When present the viewer shows a Day / Night switch.
 * Shoot both from the same tripod position so the view lines up when switching.
 */
export type PanoramaLightingVariant = {
  src: string;
  poster: StaticImageData;
  posterAlt: string;
  /** Shown under the viewer while this lighting is selected. */
  note: string;
};

export type PanoramaScene = {
  id: string;
  label: string;
  /** Short context shown under the viewer. */
  description: string;
  src: string;
  /** Rectilinear still used as the poster before the viewer loads. */
  poster: StaticImageData;
  posterAlt: string;
  defaultYaw: number;
  defaultPitch?: number;
  hotspots: PanoramaHotspot[];
  /** Night / low-light capture of the same space, if one exists. */
  night?: PanoramaLightingVariant;
  credit: { label: string; href: string };
};

export const panoramaScenes: PanoramaScene[] = [
  {
    id: "cafe",
    label: "Café",
    description: "A neighbourhood café with lounge seating, a mezzanine and a staircase between floors.",
    src: "/panoramas/cafe.jpg",
    poster: cafeCorner,
    posterAlt: "Café corner with a table for two and framed botanical prints",
    defaultYaw: 43,
    hotspots: [
      {
        id: "cafe-seating",
        yaw: -133,
        pitch: -12,
        title: "Lounge seating",
        body: "Hotspots can describe seating options, capacity or reservation details.",
      },
      {
        id: "cafe-mezzanine",
        yaw: 0,
        pitch: 12,
        title: "Mezzanine level",
        body: "Navigation points can take visitors upstairs to the next scene.",
      },
    ],
    night: {
      src: "/panoramas/cafe-night.jpg",
      poster: cafeCornerNight,
      posterAlt: "The same café corner in the evening, lit by a warm birdcage wall lamp",
      note: SIMULATED_NIGHT_NOTE,
    },
    credit: { label: "Comfy Café — Poly Haven (CC0)", href: "https://polyhaven.com/a/comfy_cafe" },
  },
  {
    id: "banquet-hall",
    label: "Banquet hall",
    description: "A heritage banquet hall with columns, a balcony and parquet floors — typical of wedding venues.",
    src: "/panoramas/banquet-hall.jpg",
    poster: banquetBalcony,
    posterAlt: "Ornate banquet hall with columns and a balcony",
    defaultYaw: 100,
    defaultPitch: 4,
    hotspots: [
      {
        id: "banquet-balcony",
        yaw: 100,
        pitch: 30,
        title: "Gallery balcony",
        body: "Venues can add capacities, dimensions or photo-spot notes here.",
      },
      {
        id: "banquet-doors",
        yaw: -72,
        pitch: -2,
        title: "Main entrance",
        body: "Show couples how guests arrive and where the stage would face.",
      },
    ],
    night: {
      src: "/panoramas/banquet-hall-night.jpg",
      poster: banquetBalconyNight,
      posterAlt: "The banquet hall in the evening with its chandeliers lit, glowing on the columns and balcony",
      note: SIMULATED_NIGHT_NOTE,
    },
    credit: { label: "Vestibule — Poly Haven (CC0)", href: "https://polyhaven.com/a/vestibule" },
  },
  {
    id: "event-hall",
    label: "Event hall",
    description: "A large hall with a stage — useful for conferences, functions and campus auditoriums.",
    src: "/panoramas/event-hall.jpg",
    poster: eventStage,
    posterAlt: "Large hall with a stage and patterned floor",
    defaultYaw: 130,
    hotspots: [
      {
        id: "event-stage",
        yaw: 130,
        pitch: 2,
        title: "Stage",
        body: "Information panels can list AV equipment, stage size and seating layouts.",
      },
    ],
    night: {
      src: "/panoramas/event-hall-night.jpg",
      poster: eventStageNight,
      posterAlt: "The event hall at night with ceiling lights on and a warm spotlight on the stage",
      note: SIMULATED_NIGHT_NOTE,
    },
    credit: { label: "Dancing Hall — Poly Haven (CC0)", href: "https://polyhaven.com/a/dancing_hall" },
  },
  {
    id: "heritage-loft",
    label: "Heritage room",
    description: "A sunlit period room — the kind of character space buyers and guests want to see in context.",
    src: "/panoramas/heritage-loft.jpg",
    poster: loft,
    posterAlt: "Heritage room with a green wall, armchair and writing desk",
    defaultYaw: -90,
    hotspots: [
      {
        id: "loft-desk",
        yaw: -78,
        pitch: -10,
        title: "Writing corner",
        body: "Property tours can flag features, finishes or facing direction.",
      },
    ],
    night: {
      src: "/panoramas/heritage-loft-night.jpg",
      poster: loftNight,
      posterAlt: "The heritage room at night, lit by a desk lamp and candles with dark windows",
      note: SIMULATED_NIGHT_NOTE,
    },
    credit: {
      label: "Photo Studio Loft Hall — Poly Haven (CC0)",
      href: "https://polyhaven.com/a/photo_studio_loft_hall",
    },
  },
  {
    id: "garden-courtyard",
    label: "Garden courtyard",
    description: "A landscaped courtyard with a pond and pavilion — outdoor areas matter to resort guests.",
    src: "/panoramas/garden-courtyard.jpg",
    poster: garden,
    posterAlt: "Garden courtyard with a pond and pavilion",
    defaultYaw: -47,
    hotspots: [
      {
        id: "garden-pavilion",
        yaw: -50,
        pitch: 10,
        title: "Pavilion",
        body: "Resorts can highlight outdoor dining, event lawns or guided walks.",
      },
    ],
    night: {
      src: "/panoramas/garden-courtyard-night.jpg",
      poster: gardenNight,
      posterAlt: "The garden courtyard under a starry sky with the pagoda and lanterns glowing",
      note: SIMULATED_NIGHT_NOTE,
    },
    credit: { label: "Chinese Garden — Poly Haven (CC0)", href: "https://polyhaven.com/a/chinese_garden" },
  },
  {
    id: "waterfront-plaza",
    label: "Waterfront plaza",
    description: "Modern architecture beside a river — exterior context for commercial and institutional buildings.",
    src: "/panoramas/waterfront-plaza.jpg",
    poster: waterfront,
    posterAlt: "Modern glass building beside a river",
    defaultYaw: 0,
    hotspots: [
      {
        id: "waterfront-river",
        yaw: 0,
        pitch: -4,
        title: "Riverfront view",
        body: "Exterior scenes help visitors recognise the approach and entrance.",
      },
    ],
    night: {
      src: "/panoramas/waterfront-plaza-night.jpg",
      poster: waterfrontNight,
      posterAlt: "The waterfront plaza at night with lit windows, floor lights and a starry sky",
      note: SIMULATED_NIGHT_NOTE,
    },
    credit: {
      label: "Modern Buildings 2 — Poly Haven (CC0)",
      href: "https://polyhaven.com/a/modern_buildings_2",
    },
  },
];
