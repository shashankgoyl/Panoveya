/**
 * Central site settings for SpotVibe.
 *
 * Every piece of company information shown on the website (contact details,
 * social profiles, brand copy) is read from this file. Update it here once and
 * it changes everywhere: header, footer, contact page, structured data and llms.txt.
 *
 * IMPORTANT: Values set to `null` are deliberate placeholders. The website shows
 * a "not yet published" placeholder instead of inventing details. Replace them
 * with genuine, verified business information before launch.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  // Vercel exposes the production domain at build time for previews/production.
  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) return `https://${vercelProduction}`;
  return "http://localhost:3000";
}

export type SocialLink = {
  /** Display label, e.g. "Instagram" */
  label: string;
  /** Full profile URL. Leave `null` until the account genuinely exists. */
  href: string | null;
};

export const siteConfig = {
  name: "SpotVibe",
  legalName: null as string | null, // e.g. "SpotVibe Technologies Pvt. Ltd." once registered
  tagline: "Feel the place before you go.",
  mission:
    "Help people experience physical places digitally and help businesses turn online visitors into real customers.",
  description:
    "SpotVibe is a Delhi-based startup that shoots 360° virtual tours of cafés, restaurants, gyms, hostels, PGs, salons, clinics, offices, hotels and shops, and publishes them on Google Maps so customers can look inside before they visit. It serves Delhi NCR.",
  url: resolveSiteUrl(),
  locale: "en_IN",
  country: "India",
  city: "New Delhi",
  region: "Delhi",
  /** Where the business is based, as shown on the site. */
  location: "Connaught Place, New Delhi, India",
  /** Cities served, used in structured data and answers for AI search. */
  areasServed: ["New Delhi", "Delhi", "Gurugram", "Noida", "Ghaziabad", "Faridabad"],
  /** Current public pricing (confirmed with each business before the shoot). */
  pricing: {
    advance: 199,
    afterLiveMin: 1999,
    afterLiveMax: 9999,
    summary:
      "A mandatory ₹199 booking fee to confirm the shoot (separate from the shoot price), then a one-time ₹1,999–₹9,999 for the shoot depending on the size of the space. No monthly fees. Multi-outlet and bulk shoots are priced on request.",
  },
  /** Year the business started trading — used in the copyright line. */
  foundingYear: 2026,

  contact: {
    /** Public enquiry email. */
    email: "spotvibe360@gmail.com" as string | null,
    /** Public phone number with country code, e.g. "+91 98xxxxxxx". */
    phone: "+91 93184 19914" as string | null,
    /** WhatsApp number in international format without "+", e.g. "9198xxxxxxxx". */
    whatsapp: "919318419914" as string | null,
    /** Message pre-filled in WhatsApp when a visitor taps a WhatsApp button. */
    whatsappGreeting:
      "Hi SpotVibe! I found you on your website and I'm interested in a 360° virtual tour for my business. Could you share more details?",
    /** Registered or office address. Leave null unless verified. */
    address: null as string | null,
    /** Short statement about service coverage shown on contact pages. */
    serviceArea:
      "Based in Connaught Place, New Delhi. We shoot across Delhi NCR: Delhi, Gurugram, Noida, Ghaziabad and Faridabad.",
    /** Typical response time statement. Keep it honest. */
    responseTime: "We aim to reply to new enquiries within two working days.",
  },

  social: [
    { label: "Instagram", href: "https://www.instagram.com/spotvibe360/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/spotvibe360/" },
    { label: "YouTube", href: null },
    { label: "X (Twitter)", href: null },
  ] satisfies SocialLink[] as SocialLink[],

  /** Optional handle for Twitter/X card metadata, e.g. "@spotvibe". */
  twitterHandle: null as string | null,
} as const;

export const hasContactEmail = () => Boolean(siteConfig.contact.email);
export const activeSocialLinks = () =>
  siteConfig.social.filter((s): s is { label: string; href: string } => Boolean(s.href));

/** wa.me link for the public WhatsApp number, with an optional pre-filled message. */
export function whatsappUrl(text: string = siteConfig.contact.whatsappGreeting) {
  const number = siteConfig.contact.whatsapp;
  if (!number) return null;
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
