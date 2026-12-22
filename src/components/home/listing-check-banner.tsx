import Link from "next/link";
import { ArrowRight, SearchCheck } from "lucide-react";

/** Homepage nudge to the free Google Maps listing check. */
export function ListingCheckBanner() {
  return (
    <section aria-labelledby="listing-check-banner" className="bg-white py-10">
      <div className="container-page">
        <div className="flex flex-col gap-5 rounded-[1.5rem] bg-midnight-950 p-6 text-white ring-2 ring-mint-400 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-mint-400 text-midnight-950">
              <SearchCheck aria-hidden className="size-6" />
            </span>
            <div>
              <h2 id="listing-check-banner" className="text-xl font-semibold sm:text-2xl">
                Free Google Maps listing check
              </h2>
              <p className="mt-1 text-slate-300">
                Send your Maps link. Get your listing&apos;s top 3 fixes on WhatsApp within 24 hours. No cost, no obligation.
              </p>
            </div>
          </div>
          <Link
            href="/free-listing-check"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-mint-400 px-6 text-sm font-semibold text-midnight-950 hover:bg-mint-300"
          >
            Check my listing <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
