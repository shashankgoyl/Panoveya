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

const pill =
  "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-semibold whitespace-nowrap transition sm:px-3 sm:text-sm";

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
          <ul className="grid gap-6 md:grid-cols-3">
            {team.map((m) => {
              const digits = digitsOnly(m.phone);
              const initials = m.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2);
              return (
                <li key={m.name} className="flex flex-col rounded-[1.5rem] bg-white p-5 ring-1 ring-midnight-900/6 sm:p-7">
                  <div className="flex items-center gap-4">
                    {m.photo ? (
                      <Image
                        src={m.photo}
                        alt={`${m.name}, ${m.role} at SpotVibe`}
                        width={80}
                        height={80}
                        className="size-20 shrink-0 rounded-full object-cover ring-2 ring-mint-400 ring-offset-2"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="flex size-20 shrink-0 items-center justify-center rounded-full bg-midnight-950 font-display text-xl font-semibold text-mint-300 ring-2 ring-mint-400/40 ring-offset-2"
                      >
                        {initials}
                      </span>
                    )}
                    <div>
                      <h2 className="text-xl font-semibold text-ink-900">{m.name}</h2>
                      <p className="text-sm font-semibold text-mint-700">{m.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 flex-1 text-ink-500">{m.about}</p>
                  <p className="mt-5 font-semibold text-ink-900">{m.phone}</p>
                  <div className="mt-4 flex gap-1.5 sm:gap-2">
                    <a href={`tel:+${digits}`} className={`${pill} bg-midnight-950 text-white hover:bg-midnight-700`}>
                      <Phone aria-hidden className="size-4" /> Call
                    </a>
                    <a
                      href={`https://wa.me/${digits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${pill} bg-[#25D366] text-[#062a17] hover:brightness-95`}
                    >
                      <WhatsAppIcon className="size-4" /> WhatsApp
                    </a>
                    <a
                      href={`https://www.instagram.com/${m.instagram}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${pill} bg-mist-100 text-ink-900 ring-1 ring-midnight-900/10 hover:ring-mint-600`}
                      aria-label={`${m.name} on Instagram (@${m.instagram})`}
                    >
                      <InstagramIcon className="size-4" /> Instagram
                    </a>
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
                <a href={`tel:+${digitsOnly(contact.phone)}`} className={`${pill} bg-midnight-950 text-white hover:bg-midnight-700`}>
                  <Phone aria-hidden className="size-4" /> {contact.phone}
                </a>
              )}
              {companyWa && (
                <a href={companyWa} target="_blank" rel="noopener noreferrer" className={`${pill} bg-[#25D366] text-[#062a17] hover:brightness-95`}>
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
              )}
              {contact.email && (
                <a href={`mailto:${contact.email}`} className={`${pill} bg-mist-100 text-ink-900 ring-1 ring-midnight-900/10 hover:ring-mint-600`}>
                  <Mail aria-hidden className="size-4" /> {contact.email}
                </a>
              )}
              <a
                href={companyInstagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${pill} bg-mist-100 text-ink-900 ring-1 ring-midnight-900/10 hover:ring-mint-600`}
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
