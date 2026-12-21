import type { Metadata } from "next";
import {
  Award,
  Camera,
  GraduationCap,
  MapPinned,
  MessageCircle,
  Store,
} from "lucide-react";
import { FaqList } from "@/components/home/faq-section";
import { VolunteerForm } from "@/components/forms/volunteer-form";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Volunteer with SpotVibe",
  description:
    "Volunteer with SpotVibe in Delhi NCR: help local businesses get 360° views on Google Maps, learn 360° shooting on real shoots, and earn a certificate and LinkedIn recommendation.",
  path: "/volunteer",
});

const perks = [
  {
    icon: Award,
    title: "Certificate + LinkedIn recommendation",
    body: "A SpotVibe volunteer certificate and a personal LinkedIn recommendation from one of our co-founders.",
  },
  {
    icon: GraduationCap,
    title: "Learn 360° shooting",
    body: "Hands-on training on real shoots: 360° capture, blurring faces and publishing views on Google Maps.",
  },
];

const roles = [
  {
    icon: Store,
    title: "Find businesses",
    body: "Spot cafés, restaurants, gyms and shops near you that need a 360° view, talk to the owner and connect them with us.",
  },
  {
    icon: Camera,
    title: "Help on shoots",
    body: "Join our team on site: set up the tripod, plan the spots, keep the space clear and learn how each shoot is done.",
  },
];

const steps = [
  {
    icon: MessageCircle,
    title: "Sign up",
    body: "Fill in the short form below. It takes two minutes.",
  },
  {
    icon: MapPinned,
    title: "Quick call",
    body: "A co-founder calls or WhatsApps you to plan your first task near you.",
  },
  {
    icon: Award,
    title: "Start and grow",
    body: "Help on real projects and earn your certificate and recommendation.",
  },
];

const faqs = [
  {
    question: "Is this paid?",
    answer:
      "No, this is a volunteer program. You get a certificate, a LinkedIn recommendation and hands-on 360° training instead of pay.",
  },
  {
    question: "Do I need a camera or any experience?",
    answer:
      "No. We train you on real shoots with our equipment. You just need to be curious and reliable.",
  },
  {
    question: "Where and when?",
    answer:
      "Across Delhi NCR, at times that suit you. Finding businesses can fit around college or work; shoots usually happen before opening hours.",
  },
  {
    question: "When do I get the certificate and recommendation?",
    answer:
      "Once you've actively helped on SpotVibe projects. We'll tell you what that means for your role on our first call.",
  },
];

export default function VolunteerPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Volunteer", path: "/volunteer" },
        ]}
        eyebrow="Volunteer program"
        title="Volunteer With SpotVibe."
        intro="Help local businesses in Delhi NCR show their space on Google Maps in 360°, learn 360° shooting on real projects, and earn a certificate and LinkedIn recommendation."
      >
        <ButtonLink href="#volunteer-form" size="lg">
          Become a volunteer
        </ButtonLink>
      </PageHero>

      <section
        className="bg-mist-50 py-16 lg:py-24"
        aria-labelledby="perks-heading"
      >
        <div className="container-page">
          <SectionHeading
            id="perks-heading"
            eyebrow="Perks"
            title="What you get"
          />
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {perks.map((p) => (
              <li
                key={p.title}
                className="rounded-[var(--radius-card)] bg-midnight-950 p-7 text-white ring-1 ring-mint-400/20"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-mint-400 text-midnight-950">
                  <p.icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-300">{p.body}</p>
              </li>
            ))}
          </ul>

          <SectionHeading
            id="roles-heading"
            eyebrow="Roles"
            title="How you can help"
            className="mt-20"
          />
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {roles.map((r) => (
              <li
                key={r.title}
                className="rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-midnight-900/6"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-midnight-900 text-mint-300">
                  <r.icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink-900">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {r.body}
                </p>
              </li>
            ))}
          </ul>

          <ol className="mt-16 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-mint-100 font-display text-sm font-semibold text-mint-800">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-ink-900">{s.title}</h3>
                  <p className="mt-1 text-sm text-ink-500">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-16 max-w-3xl">
            <h2 className="mb-6 text-2xl font-semibold text-ink-900">
              Volunteer FAQs
            </h2>
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      <section
        id="volunteer-form"
        aria-labelledby="volunteer-form-heading"
        className="bg-white py-16 lg:py-24"
      >
        <div className="container-page max-w-4xl">
          <div className="rounded-[1.5rem] bg-mist-50 p-6 ring-1 ring-midnight-900/6 sm:p-10">
            <h2
              id="volunteer-form-heading"
              className="text-3xl font-semibold text-ink-900"
            >
              Sign up to volunteer
            </h2>
            <p className="mt-2 mb-8 text-ink-500">
              Takes about two minutes. We&apos;ll only use your details to
              contact you about volunteering.
            </p>
            <VolunteerForm
              fallback={{
                email: contact.email,
                whatsapp: contact.whatsapp,
                phone: contact.phone,
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
