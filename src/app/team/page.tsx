import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { siWhatsapp } from "simple-icons";
import { FinalCta } from "@/components/home/final-cta";
import { InstagramIcon, InstagramReels } from "@/components/social/instagram-reels";
import { companyInstagram } from "@/content/reels";
import { siteConfig, whatsappUrl } from "@/content/site";
import { digitsOnly, team } from "@/content/team";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, pageMetadata, teamJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Team — Contact SpotVibe Directly",
  description:
    "Meet SpotVibe's co-founders: Shashank Goyal (technical), Ujjawal Gupta (shoots) and Naman Gupta (social media). Call, WhatsApp or follow us on Instagram.",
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
  "inline-flex size-[clamp(28px,8vw,38px)] shrink-0 items-center justify-center gap-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition lg:h-10 lg:w-auto lg:px-3";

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
          <p className="mt-5 max-w-xl text-lg text-slate-300">Talk to us directly. We&apos;re one call away.</p>
        </div>
      </section>

      <section aria-label="Team members" className="bg-mist-50 py-14 lg:py-20">
        <div className="container-page">
          {/* Three profile cards side by side on every screen: a large photo with name and role on it,
              then contact buttons (icon-only on phones, labelled on large screens). */}
          <ul className="-mx-2 grid grid-cols-3 gap-2 sm:mx-0 sm:gap-4 lg:gap-6">
            {team.map((m) => {
              const digits = digitsOnly(m.phone);
              const initials = m.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2);
              const [roleLead, roleArea] = m.role.split(" · ");
              return (
                <li
                  key={m.name}
                  className="flex min-w-0 flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-[0_10px_30px_-12px_rgb(4_10_23/0.25)] ring-1 ring-midnight-900/8 transition hover:-translate-y-0.5 lg:rounded-[1.75rem]"
                >
                  <div className="relative aspect-[3/4] w-full bg-midnight-950">
                    {m.photo ? (
                      <Image
                        src={m.photo}
                        alt={`${m.name}, ${m.role} at SpotVibe`}
                        fill
                        sizes="(min-width: 1024px) 30vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="absolute inset-0 flex items-center justify-center font-display text-4xl font-semibold text-mint-300"
                      >
                        {initials}
                      </span>
                    )}
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-midnight-950/95 via-midnight-950/30 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2.5 text-white sm:p-4 lg:p-6">
                      <h2 className="text-[13px] leading-tight font-semibold sm:text-lg lg:text-2xl">{m.name}</h2>
                      <p className="mt-0.5 text-[10.5px] leading-snug font-semibold text-mint-300 sm:text-xs lg:mt-1 lg:text-sm">
                        <span className="block lg:inline">{roleLead}</span>
                        {roleArea && (
                          <>
                            <span className="hidden lg:inline"> · </span>
                            <span className="block lg:inline">{roleArea}</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col px-1.5 py-2.5 sm:p-4 lg:p-6">
                    <p className="hidden flex-1 text-ink-500 lg:block">{m.about}</p>
                    <p className="hidden font-semibold text-ink-900 lg:mt-4 lg:block">{m.phone}</p>
                    <div className="flex justify-center gap-[3px] sm:gap-1.5 lg:mt-4 lg:justify-start lg:gap-2">
                      <a
                        href={`tel:+${digits}`}
                        aria-label={`Call ${m.name}, ${m.phone}`}
                        className={`${pill} bg-midnight-950 text-white hover:bg-midnight-700`}
                      >
                        <Phone aria-hidden className="size-4" /> <span className="hidden lg:inline">Call</span>
                      </a>
                      <a
                        href={`https://wa.me/${digits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${m.name}`}
                        className={`${pill} bg-[#25D366] text-[#062a17] hover:brightness-95`}
                      >
                        <WhatsAppIcon className="size-4" /> <span className="hidden lg:inline">WhatsApp</span>
                      </a>
                      <a
                        href={`https://www.instagram.com/${m.instagram}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${m.name} on Instagram (@${m.instagram})`}
                        className={`${pill} bg-mist-100 text-ink-900 ring-1 ring-midnight-900/10 hover:ring-mint-600`}
                      >
                        <InstagramIcon className="size-4" /> <span className="hidden lg:inline">Instagram</span>
                      </a>
                    </div>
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
            </div>
          </div>
        </div>
      </section>

      <InstagramReels />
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
