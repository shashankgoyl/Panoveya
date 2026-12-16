import { CalendarCheck, Camera, MapPin } from "lucide-react";

const steps = [
  { icon: CalendarCheck, title: "Book", body: "Message us on WhatsApp and pick a time that suits you." },
  { icon: Camera, title: "We shoot in 360°", body: "30–90 minutes on site. No need to close. Faces are blurred." },
  { icon: MapPin, title: "Live on Google Maps", body: "Usually within a week. Pay the final amount only after it's live." },
];

/** Three steps, one line each: the whole service at a glance. */
export function StepsSection() {
  return (
    <section id="how-it-works" aria-labelledby="steps-heading" className="bg-white py-20 lg:py-28">
      <div className="container-page">
        <h2 id="steps-heading" className="max-w-2xl text-3xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
          Live on Google Maps in three steps.
        </h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-midnight-900/10 pt-6">
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-semibold text-mint-700">0{i + 1}</span>
                <s.icon aria-hidden className="size-5 text-mint-600" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-ink-900">{s.title}</h3>
              <p className="mt-2 text-ink-500">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-sm font-medium text-ink-500">
          One-time price · No monthly fees · Prices confirmed before the shoot
        </p>
      </div>
    </section>
  );
}
