import type { Metadata } from "next";
import { samplePanoramas } from "@/content/samples";
import { absoluteUrl, siteConfig } from "@/content/site";
import { team } from "@/content/team";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Use the full title as-is instead of applying the "| SpotVibe" template. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Page-specific share image (defaults to the site Open Graph card). */
  image?: { url: string; width?: number; height?: number; alt: string };
};

/** Builds per-page metadata with canonical URL, Open Graph and Twitter card data. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  type = "website",
  publishedTime,
  modifiedTime,
  image: customImage,
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  const image = customImage ?? {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${siteConfig.name} — ${siteConfig.tagline}`,
  };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [image],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
      ...(siteConfig.twitterHandle ? { site: siteConfig.twitterHandle } : {}),
    },
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD builders. Only factual, verifiable properties are included. */
/* ------------------------------------------------------------------ */

const orgId = () => `${siteConfig.url}/#organization`;

export function organizationJsonLd() {
  const sameAs = siteConfig.social.map((s) => s.href).filter(Boolean);
  const { contact, pricing } = siteConfig;
  return {
    "@context": "https://schema.org",
    // A local service business (ProfessionalService is a LocalBusiness type).
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId(),
    name: siteConfig.name,
    alternateName: ["SpotVibe 360", "spotvibe360"],
    ...(siteConfig.legalName ? { legalName: siteConfig.legalName } : {}),
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    image: [absoluteUrl("/opengraph-image"), ...samplePanoramas.map((p) => absoluteUrl(p.src))],
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    foundingDate: String(siteConfig.foundingYear),
    foundingLocation: { "@type": "Place", name: "New Delhi, India" },
    founder: team.map((m) => ({ "@id": personId(slugify(m.name)) })),
    numberOfEmployees: { "@type": "QuantitativeValue", value: team.length },
    employee: team.map((m) => ({ "@id": personId(slugify(m.name)) })),
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.region,
      addressCountry: "IN",
    },
    areaServed: siteConfig.areasServed.map((name) => ({ "@type": "City", name })),
    priceRange: `₹${pricing.advance}–₹${pricing.afterLiveMax.toLocaleString("en-IN")}`,
    currenciesAccepted: "INR",
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    knowsAbout: [
      "360° virtual tours",
      "Google Maps 360° photos",
      "Google Business Profile photos",
      "360° photography",
      "3D walkthrough tours",
      "Virtual tours for cafés and restaurants",
      "Virtual tours for gyms",
      "Virtual tours for hostels and PGs",
      "Virtual tours for salons, spas and clinics",
      "Virtual tours for coworking spaces and offices",
      "Virtual tours for hotels and resorts",
      "Virtual tours for wedding venues",
      "Virtual tours for real estate",
      "Virtual tours for retail showrooms",
      "Virtual tours for schools and institutes",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "360° tours for local businesses",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "360° view on Google Maps",
            description:
              "On-site 360° shoot (30–90 minutes) of a business's interior, published on its Google Maps listing, usually within a week.",
          },
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "INR",
            minPrice: pricing.advance + pricing.afterLiveMin,
            maxPrice: pricing.advance + pricing.afterLiveMax,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "3D walkthrough tour",
            description: "Room-to-room 3D walkthrough of a space, priced on request.",
          },
        },
      ],
    },
    ...(sameAs.length ? { sameAs } : {}),
    ...(contact.email || contact.phone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
            ...(contact.email ? { email: contact.email } : {}),
            ...(contact.phone ? { telephone: contact.phone } : {}),
          },
        }
      : {}),
  };
}

const slugify = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const personId = (slug: string) => `${siteConfig.url}/team#${slug}`;

/** One Person per team member, linked to the organisation. */
export function teamJsonLd() {
  return team.map((m) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(slugify(m.name)),
    name: m.name,
    jobTitle: m.role,
    url: absoluteUrl(`/team#${slugify(m.name)}`),
    knowsAbout: ["360° photography", "Google Maps 360° tours"],
    description: m.about,
    telephone: m.phone,
    ...(m.photo ? { image: absoluteUrl(m.photo) } : {}),
    sameAs: [`https://www.instagram.com/${m.instagram}/`, ...(m.linkedin ? [m.linkedin] : [])],
    worksFor: { "@id": orgId() },
  }));
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** A list page (e.g. all shoots) with its items in order. */
export function itemListJsonLd(input: { name: string; path: string; items: { name: string; path: string }[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    url: absoluteUrl(input.path),
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: input.items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        url: absoluteUrl(it.path),
      })),
    },
  };
}

/** A client shoot: the business photographed, and its walkthrough videos. */
export function shootJsonLd(input: {
  businessName: string;
  path: string;
  description: string;
  locality?: string | null;
  city?: string | null;
  date?: string | null;
  image?: string | null;
  mapsUrl?: string | null;
  videos: { src: string; poster?: string; label?: string }[];
  panoramas?: { src: string; label: string }[];
}) {
  const abs = (u: string) => (u.startsWith("http") ? u : absoluteUrl(u));
  const place = {
    "@type": "LocalBusiness",
    name: input.businessName,
    address: {
      "@type": "PostalAddress",
      ...(input.locality ? { streetAddress: input.locality } : {}),
      ...(input.city ? { addressLocality: input.city } : {}),
      addressCountry: "IN",
    },
    ...(input.mapsUrl ? { hasMap: input.mapsUrl } : {}),
  };
  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: `${input.businessName} — 360° shoot by ${siteConfig.name}`,
      url: absoluteUrl(input.path),
      description: input.description,
      creator: { "@id": orgId() },
      about: place,
      ...(input.date ? { dateCreated: input.date } : {}),
      ...(input.image ? { image: abs(input.image) } : {}),
    },
    ...input.videos.map((v) => ({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: `${input.businessName}: ${v.label ?? "walkthrough"}`,
      description: `${v.label ?? "Walkthrough"} at ${input.businessName}, shot in 360° by ${siteConfig.name}.`,
      contentUrl: abs(v.src),
      ...(v.poster ? { thumbnailUrl: abs(v.poster) } : input.image ? { thumbnailUrl: abs(input.image) } : {}),
      uploadDate: input.date ?? undefined,
      publisher: { "@id": orgId() },
    })),
    ...(input.panoramas ?? []).map((p) => ({
      "@context": "https://schema.org",
      "@type": "ImageObject",
      contentUrl: abs(p.src),
      name: `${input.businessName}: ${p.label}`,
      caption: `360° photo of ${p.label.toLowerCase()} at ${input.businessName}${input.city ? `, ${input.city}` : ""}, shot by ${siteConfig.name}`,
      creator: { "@id": orgId() },
      creditText: siteConfig.name,
      ...(input.date ? { dateCreated: input.date } : {}),
    })),
  ];
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: { "@id": orgId() },
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  audience?: string[];
  image?: string;
  /** A single neighbourhood this page is about; defaults to every city we serve. */
  areaServed?: { name: string; city: string };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    serviceType: input.serviceType,
    ...(input.image ? { image: absoluteUrl(input.image) } : {}),
    provider: { "@id": orgId() },
    areaServed: input.areaServed
      ? {
          "@type": "Place",
          name: `${input.areaServed.name}, ${input.areaServed.city}`,
          containedInPlace: { "@type": "City", name: input.areaServed.city },
        }
      : siteConfig.areasServed.map((name) => ({ "@type": "City", name })),
    ...(input.audience?.length
      ? {
          audience: input.audience.map((a) => ({ "@type": "BusinessAudience", audienceType: a })),
        }
      : {}),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  published: string;
  updated?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    mainEntityOfPage: absoluteUrl(input.path),
    datePublished: input.published,
    dateModified: input.updated ?? input.published,
    author: { "@id": orgId() },
    publisher: { "@id": orgId() },
    image: absoluteUrl("/opengraph-image"),
  };
}

/** SpotVibe's own sample 360° photos, as ImageObjects credited to SpotVibe. */
export function samplePhotosJsonLd() {
  return samplePanoramas.map((p) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: absoluteUrl(p.src),
    name: p.label,
    caption: p.caption,
    description: `${p.caption}. Equirectangular 360° panorama; faces blurred.`,
    creator: { "@id": orgId() },
    copyrightHolder: { "@id": orgId() },
    creditText: siteConfig.name,
    contentLocation: { "@type": "Place", name: siteConfig.city },
  }));
}
