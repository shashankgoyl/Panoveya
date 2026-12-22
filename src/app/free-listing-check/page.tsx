import type { Metadata } from "next";
import { Camera, Eye, ImageIcon, MapPin, MessageCircle, SearchCheck } from "lucide-react";
import { FaqList } from "@/components/home/faq-section";
import { ListingCheckForm } from "@/components/forms/listing-check-form";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Free Google Maps Listing Check",
  description:
    "Send us your Google Maps link and get a free check of your business listing within 24 hours: photos, 360° view, details and the 3 changes that would help most. No obligation.",
  path: "/free-listing-check",
});

const checks = [
  { icon: Eye, title: "360° view", body: "Whether customers can look around inside, and how clear it is." },
  { icon: ImageIcon, title: "Photos", body: "How many photos you have, how recent and how they compare with places near you." },
  { icon: MapPin, title: "Basic details", body: "Hours, category, phone and description: the things people check before visiting." },
  { icon: SearchCheck, title: "Top 3 fixes", body: "The three changes that would help your listing most, in plain words." },
];

const faqs = [
  {
    question: "Is it really free?",
    answer: "Yes. You get the report on WhatsApp with no charge and no obligation. If you'd like a 360° shoot afterwards, we'll tell you the price; if not, that's fine.",
  },
  {
    question: "Do I need to give you access to my Google account?",
    answer: "No. We only look at what any customer can see on Google Maps. We never ask for passwords.",
  },
  {
    question: "How long does it take?",
    answer: "Usually within 24 hours, by WhatsApp. Busy days may take a little longer.",
  },
  {
    question: "Which businesses can use it?",
    answer: "Any business with a Google Maps listing, anywhere in India: cafés, restaurants, gyms, libraries, PGs, salons, shops, offices and more.",
  },
];

export default function FreeListingCheckPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Free listing check", path: "/free-listing-check" },
        ]}
        eyebrow="Free tool"
        title="Is Your Google Maps Listing Losing Customers?"
        intro="Paste your Google Maps link and we'll check your listing for free: photos, 360° view and details, plus the 3 changes that would help most. On WhatsApp within 24 hours."
      >
        <ButtonLink href="#listing-check-form" size="lg">
          Check my listing for free
        </ButtonLink>
      </PageHero>

      <section className="bg-mist-50 py-16 lg:py-24" aria-labelledby="checks-heading">
        <div className="container-page">
          <SectionHeading id="checks-heading" eyebrow="What we check" title="What your report covers" />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {checks.map((c) => (
              <li key={c.title} className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-midnight-900/6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-midnight-900 text-mint-300">
                  <c.icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink-900">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{c.body}</p>
              </li>
            ))}
          </ul>

          <ol className="mt-12 grid gap-6 rounded-[1.75rem] bg-midnight-950 p-7 text-white ring-2 ring-mint-400 sm:p-10 md:grid-cols-3">
            {[
              { icon: MapPin, title: "Send your link", body: "Copy your business's Google Maps link and paste it below." },
              { icon: SearchCheck, title: "We check it", body: "A SpotVibe co-founder reviews your listing by hand." },
              { icon: MessageCircle, title: "Get your report", body: "A short report on WhatsApp within 24 hours. Free." },
            ].map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-mint-400 font-display text-sm font-semibold text-midnight-950">
                  {i + 1}
                </span>
                <div>
                  <h3 className="flex items-center gap-2 font-semibold">
                    <s.icon aria-hidden className="size-4 text-mint-300" /> {s.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="listing-check-form" aria-labelledby="listing-check-heading" className="bg-white py-16 lg:py-24">
        <div className="container-page max-w-4xl">
          <div className="rounded-[1.5rem] bg-mist-50 p-6 ring-1 ring-midnight-900/6 sm:p-10">
            <h2 id="listing-check-heading" className="flex items-center gap-3 text-3xl font-semibold text-ink-900">
              <Camera aria-hidden className="size-7 text-mint-600" /> Get your free check
            </h2>
            <p className="mt-2 mb-8 text-ink-500">Takes a minute. We never ask for your Google password.</p>
            <ListingCheckForm fallback={{ email: contact.email, whatsapp: contact.whatsapp, phone: contact.phone }} />
          </div>

          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-semibold text-ink-900">Questions</h2>
            <FaqList items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
