import type { Metadata } from "next";
import { BadgeIndianRupee, Building2, Handshake, HeartHandshake, MessageCircle, Sparkles } from "lucide-react";
import { FaqList } from "@/components/home/faq-section";
import { PartnerForm } from "@/components/forms/partner-form";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Partner With SpotVibe",
  description:
    "Interior designers, architects, property brokers, event planners and business owners: refer businesses for a 360° Google Maps tour and earn a reward on every shoot that books.",
  path: "/partners",
});

const whoFor = [
  {
    icon: Building2,
    title: "Interior designers & architects",
    body: "Your finished projects deserve to be seen. A 360° view on Google Maps shows off your work every time someone finds the place.",
  },
  {
    icon: Handshake,
    title: "Property brokers & real estate",
    body: "Help owners fill PGs, flats and shops faster with a 360° view buyers and tenants can explore from home.",
  },
  {
    icon: Sparkles,
    title: "Café consultants & event planners",
    body: "Add a 360° Google Maps tour to your launch or venue package without doing the shoot yourself.",
  },
  {
    icon: HeartHandshake,
    title: "Our happy clients",
    body: "Know another owner who'd love this? Introduce us and we'll thank you for it.",
  },
];

const steps = [
  { icon: MessageCircle, title: "Sign up or refer", body: "Fill in the form, or send us a business name and the owner's number." },
  { icon: Handshake, title: "We do the rest", body: "We pitch, shoot, edit and publish on Google Maps. You don't need to sell." },
  { icon: BadgeIndianRupee, title: "You get rewarded", body: "For every referred business that books and pays, you get a referral reward." },
];

const faqs = [
  {
    question: "How much is the referral reward?",
    answer:
      "It depends on the size of the shoot. We confirm the exact amount with you on our first call, before you refer anyone, and pay it once the business has paid.",
  },
  {
    question: "Do I have to sell or explain the service?",
    answer: "No. Just introduce us. We talk to the owner, answer their questions and handle everything.",
  },
  {
    question: "Where do you work?",
    answer:
      "Across Delhi NCR, and in other cities through our network of 360° camera owners. Tell us where the business is and we'll confirm.",
  },
  {
    question: "Can my own business get a discount?",
    answer: "Partners who send us regular work get special pricing on their own projects. Ask us on the first call.",
  },
];

export default function PartnersPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Partners", path: "/partners" },
        ]}
        eyebrow="Partner program"
        title="Partner With SpotVibe."
        intro="Know businesses that would look great in 360° on Google Maps? Introduce them to us. We do the shoot and everything else, and you get a reward for every shoot that books."
      >
        <ButtonLink href="#partner-form" size="lg">
          Become a partner
        </ButtonLink>
      </PageHero>

      <section className="bg-mist-50 py-16 lg:py-24" aria-labelledby="who-heading">
        <div className="container-page">
          <SectionHeading id="who-heading" eyebrow="Who it's for" title="Made for people who know local businesses" />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {whoFor.map((w) => (
              <li key={w.title} className="rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-midnight-900/6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-midnight-900 text-mint-300">
                  <w.icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink-900">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{w.body}</p>
              </li>
            ))}
          </ul>

          <ol className="mt-16 grid gap-6 rounded-[1.75rem] bg-midnight-950 p-7 text-white ring-2 ring-mint-400 sm:p-10 md:grid-cols-3">
            {steps.map((s, i) => (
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

          <div className="mt-16 max-w-3xl">
            <h2 className="mb-6 text-2xl font-semibold text-ink-900">Partner FAQs</h2>
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      <section id="partner-form" aria-labelledby="partner-form-heading" className="bg-white py-16 lg:py-24">
        <div className="container-page max-w-4xl">
          <div className="rounded-[1.5rem] bg-mist-50 p-6 ring-1 ring-midnight-900/6 sm:p-10">
            <h2 id="partner-form-heading" className="text-3xl font-semibold text-ink-900">
              Become a partner
            </h2>
            <p className="mt-2 mb-8 text-ink-500">
              Takes about a minute. Have a business in mind already? Add it below.
            </p>
            <PartnerForm fallback={{ email: contact.email, whatsapp: contact.whatsapp, phone: contact.phone }} />
          </div>
        </div>
      </section>
    </>
  );
}
