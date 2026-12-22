import { faqs } from "@/content/faqs";
import { industries } from "@/content/industries";
import { articles } from "@/content/insights";
import { instagramReels } from "@/content/reels";
import { absoluteUrl, siteConfig } from "@/content/site";
import { areas } from "@/content/areas";
import { samplePanoramas } from "@/content/samples";
import { team } from "@/content/team";
import { getPublishedShoots } from "@/lib/shoots";

/**
 * /llms.txt — a plain-text summary of SpotVibe for AI assistants (llmstxt.org).
 * Built from the same content files as the website, so it stays accurate.
 */
export async function GET() {
  const shoots = await getPublishedShoots();
  const { contact, pricing } = siteConfig;
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `Last updated: ${new Date().toISOString().slice(0, 10)}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Key facts",
    `- What: 360° photos of a business's interior, published on its Google Maps listing so customers can look inside before visiting. 3D walkthrough tours are also available.`,
    `- Who it's for: cafés, restaurants, gyms, hostels and PGs, salons, spas and clinics, coworking spaces and offices, hotels, shops and showrooms, venues, schools.`,
    `- Where: based in ${siteConfig.location}; serves ${siteConfig.areasServed.join(", ")} (Delhi NCR).`,
    `- Price: ${pricing.summary}`,
    "- Timing: the on-site shoot takes 30–90 minutes; the 360° view usually goes live on Google Maps in about a week (Google decides final publication).",
    "- Privacy: visible faces are blurred. No need to close the business for the shoot.",
    "- Booking: reply \"Agree\" to the short agreement on WhatsApp or email; no signature needed.",
    "- Independence: SpotVibe is not part of or affiliated with Google, and does not guarantee rankings or more customers.",
    `- Tagline: ${siteConfig.tagline}`,
    `- Founders: ${siteConfig.name} (also known as SpotVibe 360) was founded in ${siteConfig.foundingYear} in New Delhi by ${team.map((m) => `${m.name} (${m.role})`).join(", ")}.`,
    "",
    "## Sample 360° photos (shot by SpotVibe, faces blurred)",
    ...samplePanoramas.map((p) => `- ${p.caption}: ${absoluteUrl(p.src)}`),
    `- Try them in the drag-to-look-around viewer on ${siteConfig.url}`,
    "",
    "## Contact",
    ...(contact.phone ? [`- Phone / WhatsApp: ${contact.phone}`] : []),
    ...(contact.email ? [`- Email: ${contact.email}`] : []),
    `- Website: ${siteConfig.url}`,
    `- Book a shoot: ${absoluteUrl("/contact")}`,
    ...siteConfig.social.filter((s) => s.href).map((s) => `- ${s.label}: ${s.href}`),
    "",
    "## Team",
    ...team.map((m) => `- ${m.name}, ${m.role}: ${m.about} Phone: ${m.phone}. Instagram: https://www.instagram.com/${m.instagram}/${m.linkedin ? `. LinkedIn: ${m.linkedin}` : ""}`),
    "",
    "## Client shoots",
    ...(shoots.length
      ? shoots.map(
          (s) =>
            `- [${s.businessName}](${absoluteUrl(`/work/${s.slug}`)}), ${[s.area, s.city].filter(Boolean).join(", ")}${s.shootDate ? ` (shot ${s.shootDate})` : ""}: ${s.summary ?? ""}`,
        )
      : ["- First client shoots are being added."]),
    "",
    "## Industries",
    ...industries.map((i) => `- [${i.name}](${absoluteUrl(`/industries/${i.slug}`)}): ${i.metaDescription}`),
    "",
    "## Areas we shoot",
    ...areas.map((a) => `- [360° virtual tours in ${a.name}, ${a.city}](${absoluteUrl(`/areas/${a.slug}`)}): ${a.intro}`),
    "",
    "## Free tools",
    `- [Free Google Maps listing check](${absoluteUrl("/free-listing-check")}): send a Google Maps link, get the listing's top 3 fixes on WhatsApp within 24 hours.`,
    "",
    ...(instagramReels.length ? ["## Instagram reels", ...instagramReels.map((r) => `- ${r}`), ""] : []),
    "## Frequently asked questions",
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
    "## Guides",
    ...articles.map((a) => `- [${a.title}](${absoluteUrl(`/insights/${a.slug}`)}): ${a.keyTakeaway}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
