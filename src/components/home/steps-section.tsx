import { CalendarCheck, Camera, MapPin } from "lucide-react";
import type { ReactNode } from "react";

/** Step 1: a calendar with your shoot date, on a slowly turning 360° orbit. */
function CalendarVisual() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  return (
    <div className="relative flex size-full items-center justify-center bg-gradient-to-br from-mint-50 to-white [perspective:700px]">
      <svg aria-hidden viewBox="0 0 200 120" className="absolute h-[115%] w-[115%]">
        <ellipse cx="100" cy="60" rx="92" ry="34" fill="none" stroke="rgb(62 230 199 / 0.5)" strokeWidth="1.5" strokeDasharray="4 5" />
        <circle r="4.5" fill="#1fc8a8" className="motion-reduce:hidden">
          <animateMotion dur="6s" repeatCount="indefinite" path="M8 60 A92 34 0 1 1 192 60 A92 34 0 1 1 8 60" />
        </circle>
      </svg>
      <div className="animate-calendar-turn relative w-44 rounded-2xl bg-white p-3 shadow-[0_18px_40px_-18px_rgb(4_10_23/0.45)] ring-1 ring-midnight-900/10">
        <div className="flex items-center justify-between rounded-lg bg-midnight-950 px-2.5 py-1.5 text-[11px] font-semibold text-white">
          <span>Pick your slot</span>
          <CalendarCheck aria-hidden className="size-3.5 text-mint-300" />
        </div>
        <div className="mt-2 grid grid-cols-7 gap-1 text-center text-[9px] font-medium text-ink-500">
          {days.map((d) => (
            <span
              key={d}
              className={
                d === 18
                  ? "rounded-md bg-mint-400 py-0.5 font-bold text-midnight-950 ring-2 ring-mint-200"
                  : "rounded-md py-0.5"
              }
            >
              {d}
            </span>
          ))}
        </div>
        <div className="mt-2 rounded-md bg-mint-50 px-2 py-1 text-[10px] font-semibold text-mint-800">18th · 11:00 AM ✓</div>
      </div>
    </div>
  );
}

/** Step 2: a real 360° shoot rotating, with a recording 360° camera in the middle. */
function ShootVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-midnight-950">
      <div className="animate-pano-loop absolute inset-y-0 left-0 flex w-max motion-reduce:animate-none">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative looping 360° strip */}
        <img src="/industries-360/step-shoot.jpg" alt="" loading="lazy" decoding="async" className="h-full w-auto max-w-none" />
        {/* eslint-disable-next-line @next/next/no-img-element -- second copy makes the loop seamless */}
        <img src="/industries-360/step-shoot.jpg" alt="" loading="lazy" decoding="async" className="h-full w-auto max-w-none" />
      </div>
      <div className="absolute inset-0 bg-midnight-950/30" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="relative flex size-16 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/40 backdrop-blur-md">
          <span className="absolute inset-0 animate-ping rounded-full bg-mint-400/30 motion-reduce:animate-none" />
          <Camera aria-hidden className="size-7 text-white" />
        </span>
      </div>
      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-midnight-950/60 px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/20 backdrop-blur">
        <span className="size-2 animate-pulse rounded-full bg-red-500" /> REC 360°
      </span>
    </div>
  );
}

/** Step 3: a map with your pin dropping in and your 360° view popping up. */
function MapVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-[#eef2ee]">
      <svg aria-hidden viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <rect width="400" height="240" fill="#eef2ee" />
        <path d="M0 175 C80 150 140 205 230 185 S360 150 400 165 V240 H0Z" fill="#c9e3f2" />
        <rect x="250" y="20" width="110" height="70" rx="10" fill="#d4ead0" />
        <rect x="30" y="30" width="70" height="50" rx="8" fill="#d4ead0" />
        <g stroke="#ffffff" strokeLinecap="round" fill="none">
          <path d="M-10 120 H410" strokeWidth="14" />
          <path d="M170 -10 V250" strokeWidth="14" />
          <path d="M-10 40 L400 220" strokeWidth="8" />
          <path d="M60 -10 V250 M300 -10 V250 M-10 200 H410" strokeWidth="6" />
        </g>
        <g stroke="#f6d77b" strokeLinecap="round" fill="none">
          <path d="M-10 120 H410" strokeWidth="5" />
        </g>
      </svg>
      <div className="absolute top-[18%] left-[52%] flex -translate-x-1/2 flex-col items-center">
        <div className="animate-map-card mb-1 w-28 overflow-hidden rounded-xl bg-white shadow-[0_14px_30px_-12px_rgb(4_10_23/0.5)] ring-1 ring-midnight-900/10">
          <div className="relative h-14 overflow-hidden">
            <div className="animate-pano-loop-fast absolute inset-y-0 left-0 flex w-max motion-reduce:animate-none">
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative looping 360° strip */}
              <img src="/industries-360/step-map-360.jpg" alt="" loading="lazy" decoding="async" className="h-full w-auto max-w-none" />
              {/* eslint-disable-next-line @next/next/no-img-element -- second copy makes the loop seamless */}
              <img src="/industries-360/step-map-360.jpg" alt="" loading="lazy" decoding="async" className="h-full w-auto max-w-none" />
            </div>
          </div>
          <div className="flex items-center justify-between px-2 py-1 text-[10px] font-semibold text-ink-900">
            Your place <span className="rounded bg-mint-100 px-1 text-mint-800">360°</span>
          </div>
        </div>
        <MapPin aria-hidden className="animate-pin-drop size-9 fill-[#ea4335] text-white drop-shadow-md" strokeWidth={1.5} />
      </div>
    </div>
  );
}

const steps: { icon: typeof CalendarCheck; title: string; body: string; visual: ReactNode }[] = [
  {
    icon: CalendarCheck,
    title: "Book",
    body: "Message us on WhatsApp and pick a time that suits you.",
    visual: <CalendarVisual />,
  },
  {
    icon: Camera,
    title: "We shoot in 360°",
    body: "30–90 minutes on site. No need to close. Faces are blurred.",
    visual: <ShootVisual />,
  },
  {
    icon: MapPin,
    title: "Live on Google Maps",
    body: "Usually within a week. We send you the live link.",
    visual: <MapVisual />,
  },
];

/** Three steps, each with a small live visual: the whole service at a glance. */
export function StepsSection() {
  return (
    <section id="how-it-works" aria-labelledby="steps-heading" className="bg-white py-20 lg:py-28">
      <div className="container-page">
        <h2 id="steps-heading" className="max-w-2xl text-3xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
          Live on Google Maps in three steps.
        </h2>
        <ol className="mt-12 grid gap-6 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="overflow-hidden rounded-[1.5rem] bg-white shadow-[0_10px_30px_-14px_rgb(4_10_23/0.25)] ring-1 ring-midnight-900/8"
            >
              <div aria-hidden className="relative h-56 overflow-hidden">
                {s.visual}
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className="font-display text-sm font-semibold text-mint-700">0{i + 1}</span>
                  <s.icon aria-hidden className="size-5 text-mint-600" />
                </div>
                <h3 className="mt-3 text-xl font-semibold text-ink-900">{s.title}</h3>
                <p className="mt-2 text-ink-500">{s.body}</p>
              </div>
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
