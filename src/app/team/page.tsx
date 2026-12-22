import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { siWhatsapp } from "simple-icons";
import { FinalCta } from "@/components/home/final-cta";
import { InstagramIcon, InstagramReels } from "@/components/social/instagram-reels";
import { companyInstagram } from "@/content/reels";
import { companyLinkedIn } from "@/content/linkedin";
import { LinkedInIcon, LinkedInPosts } from "@/components/social/linkedin-posts";
import { siteConfig, whatsappUrl } from "@/content/site";
import { digitsOnly, team } from "@/content/team";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, pageMetadata, teamJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Founders of SpotVibe 360 — Shashank Goyal, Ujjawal Gupta, Naman Gupta",
  description:
    "SpotVibe (SpotVibe 360), the Delhi 360° Google Maps virtual tour startup, was founded in 2026 by Shashank Goyal, Ujjawal Gupta and Naman Gupta. Call, WhatsApp or follow them on Instagram and LinkedIn.",
  path: "/team",
});

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d={siWhatsapp.path} />
    </svg>
  );
}

const pillWide =
  "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition";
const pill =
  "inline-flex h-11 min-w-0 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-semibold whitespace-nowrap transition";

export default function TeamPage() {
  const { contact } = siteConfig;
  const companyWa = whatsappUrl();
  return (
    <>
      <section aria-labelledby="team-heading" className="bg-midnight-950 bg-orbit-grid text-white">
        <div className="container-page pt-16 pb-14 lg:pt-24 lg:pb-20">
          <p className="text-sm font-semibold tracking-wide text-mint-300">Team</p>
          <h1 id="team-heading" className="mt-4 max-w-3xl text-5xl leading-[1.02] font-semibold tracking-tight sm:text-7xl">
            The people behind <span className="text-mint-300">SpotVibe.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            SpotVibe (SpotVibe 360) was founded in 2026 in New Delhi by Shashank Goyal, Ujjawal Gupta and Naman Gupta. Talk
            to us directly. We&apos;re one call away.
          </p>
        </div>
      </section>

      <section aria-label="Team members" className="bg-mist-50 py-14 lg:py-20">
        <div className="container-page">
          {/* Three large profile cards. Phones and tablets: a swipeable row (scroll-snap) with the next
              card peeking in. Large screens: three columns. */}
          <p className="mb-4 flex items-center gap-1.5 text-sm font-medium text-ink-500 lg:hidden">
            Swipe to meet all three <span aria-hidden>→</span>
          </p>
          <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-6 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
            {team.map((m) => {
              const digits = digitsOnly(m.phone);
              const initials = m.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2);
              return (
                <li
                  key={m.name}
                  id={m.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                  className="flex w-[84%] max-w-[420px] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_14px_40px_-14px_rgb(4_10_23/0.35)] ring-1 ring-midnight-900/8 transition sm:w-[58%] lg:w-auto lg:max-w-none lg:hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/5] w-full bg-midnight-950">
                    {m.photo ? (
                      <Image
                        src={m.photo}
                        alt={`${m.name}, ${m.role} at SpotVibe`}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 58vw, 84vw"
                        className="object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="absolute inset-0 flex items-center justify-center font-display text-6xl font-semibold text-mint-300"
                      >
                        {initials}
                      </span>
                    )}
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-midnight-950/95 via-midnight-950/25 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <h2 className="text-2xl leading-tight font-semibold sm:text-3xl lg:text-2xl xl:text-3xl">{m.name}</h2>
                      <p className="mt-1.5 text-sm font-semibold text-mint-300">{m.role}</p>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex-1 text-ink-500">{m.about}</p>
                    <p className="mt-4 font-semibold text-ink-900">{m.phone}</p>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <a
                        href={`tel:+${digits}`}
                        aria-label={`Call ${m.name}, ${m.phone}`}
                        className={`${pill} bg-midnight-950 text-white hover:bg-midnight-700`}
                      >
                        <Phone aria-hidden className="size-4" /> Call
                      </a>
                      <a
                        href={`https://wa.me/${digits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${m.name}`}
                        className={`${pill} bg-[#25D366] text-[#062a17] hover:brightness-95`}
                      >
                        <WhatsAppIcon className="size-4" /> Chat
                      </a>
                      <a
                        href={`https://www.instagram.com/${m.instagram}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${m.name} on Instagram (@${m.instagram})`}
                        className={`${pill} bg-mist-100 text-ink-900 ring-1 ring-midnight-900/10 hover:ring-mint-600`}
                      >
                        <InstagramIcon className="size-4" /> Insta
                      </a>
                    </div>
                    {m.linkedin && (
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${m.name} on LinkedIn`}
                        className={`${pill} mt-2 w-full bg-[#0a66c2] text-white hover:brightness-110`}
                      >
                        <LinkedInIcon className="size-4" /> LinkedIn
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-col gap-5 rounded-[1.5rem] bg-white p-7 ring-1 ring-midnight-900/6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-ink-900">SpotVibe (company)</h2>
              <p className="mt-1 text-ink-500">For bookings and general questions.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {contact.phone && (
                <a href={`tel:+${digitsOnly(contact.phone)}`} className={`${pillWide} bg-midnight-950 text-white hover:bg-midnight-700`}>
                  <Phone aria-hidden className="size-4" /> {contact.phone}
                </a>
              )}
              {companyWa && (
                <a href={companyWa} target="_blank" rel="noopener noreferrer" className={`${pillWide} bg-[#25D366] text-[#062a17] hover:brightness-95`}>
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
              )}
              {contact.email && (
                <a href={`mailto:${contact.email}`} className={`${pillWide} bg-mist-100 text-ink-900 ring-1 ring-midnight-900/10 hover:ring-mint-600`}>
                  <Mail aria-hidden className="size-4" /> {contact.email}
                </a>
              )}
              <a
                href={companyInstagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${pillWide} bg-mist-100 text-ink-900 ring-1 ring-midnight-900/10 hover:ring-mint-600`}
              >
                <InstagramIcon className="size-4" /> @{companyInstagram.handle}
              </a>
              <a
                href={companyLinkedIn.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${pillWide} bg-[#0a66c2] text-white hover:brightness-110`}
              >
                <LinkedInIcon className="size-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <InstagramReels />
      <LinkedInPosts />
      <FinalCta />
      <JsonLd
        data={[
          ...teamJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Team", path: "/team" },
          ]),
        ]}
      />
    </>
  );
}
