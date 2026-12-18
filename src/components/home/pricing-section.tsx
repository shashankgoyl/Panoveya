import Link from "next/link";
import { ArrowRight, Building2, CalendarCheck, Camera, Check } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/content/site";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Public prices: the mandatory ₹199 booking fee, then the separate one-time shoot price. */
export function PricingSection() {
  const { pricing } = siteConfig;
  const wa = whatsappUrl("Hi SpotVibe, I'd like a price for a 360° shoot of my place.") ?? "/contact#enquiry";
  const cards = [
    {
      icon: CalendarCheck,
      step: "Step 1",
      name: "Booking fee",
      price: inr(pricing.advance),
      note: "Mandatory, to confirm your shoot slot",
      points: [
        "Paid when you book",
        "Separate from the shoot price, not part of it",
        "Locks your date and time",
      ],
    },
    {
      icon: Camera,
      step: "Step 2",
      name: "360° shoot",
      price: `${inr(pricing.afterLiveMin)}–${inr(pricing.afterLiveMax)}`,
      note: "One-time, depending on the size of the space",
      points: [
        "360° shoot on site (30–90 minutes)",
        "Published on your Google Maps listing",
        "Faces blurred, live link shared with you",
      ],
      highlighted: true,
    },
    {
      icon: Building2,
      step: "Bulk",
      name: "Multi-outlet & bulk",
      price: "On request",
      note: "For chains and several spaces at once",
      points: ["One quote for all your outlets", "Shoots planned around your schedule", "Same quality across locations"],
    },
  ];

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-mist-50 py-20 lg:py-28">
      <div className="container-page">
        <h2 id="pricing-heading" className="max-w-2xl text-3xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
          Simple, one-time pricing.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-ink-500">
          {inr(pricing.advance)} to book, then one shoot price. No monthly fees, ever.
        </p>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <li
              key={c.name}
              className={
                c.highlighted
                  ? "relative flex flex-col rounded-[1.75rem] bg-midnight-950 p-7 text-white shadow-[0_20px_50px_-20px_rgb(4_10_23/0.6)] ring-1 ring-mint-400/30"
                  : "flex flex-col rounded-[1.75rem] bg-white p-7 shadow-[0_10px_30px_-14px_rgb(4_10_23/0.2)] ring-1 ring-midnight-900/8"
              }
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex size-11 items-center justify-center rounded-xl ${c.highlighted ? "bg-mint-400 text-midnight-950" : "bg-midnight-950 text-mint-300"}`}
                >
                  <c.icon aria-hidden className="size-5" />
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${c.highlighted ? "bg-white/10 text-mint-300" : "bg-mist-100 text-ink-500"}`}
                >
                  {c.step}
                </span>
              </div>
              <h3 className={`mt-6 text-lg font-semibold ${c.highlighted ? "text-white" : "text-ink-900"}`}>{c.name}</h3>
              <p
                className={`mt-2 font-display text-4xl font-semibold tracking-tight ${c.highlighted ? "text-white" : "text-ink-900"}`}
              >
                {c.price}
              </p>
              <p className={`mt-2 text-sm font-medium ${c.highlighted ? "text-mint-300" : "text-mint-700"}`}>{c.note}</p>
              <ul className={`mt-6 space-y-3 text-sm ${c.highlighted ? "text-slate-200" : "text-ink-500"}`}>
                {c.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <Check aria-hidden className={`mt-0.5 size-4 shrink-0 ${c.highlighted ? "text-mint-400" : "text-mint-600"}`} />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-500">
            Example: a {inr(pricing.afterLiveMin)} shoot costs {inr(pricing.advance + pricing.afterLiveMin)} in total (
            {inr(pricing.advance)} booking + {inr(pricing.afterLiveMin)} shoot). Your exact price is confirmed before
            the shoot.
          </p>
          <div className="flex shrink-0 gap-3">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-midnight-950 px-5 text-sm font-semibold text-white hover:bg-midnight-700"
            >
              Get your price <ArrowRight aria-hidden className="size-4" />
            </a>
            <Link
              href="/contact#enquiry"
              className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-ink-900 ring-1 ring-midnight-900/10 hover:ring-mint-600"
            >
              Book a shoot
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
