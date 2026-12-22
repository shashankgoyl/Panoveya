"use client";

import { posterOf } from "@/lib/panorama";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Viewer as PsvViewer } from "@photo-sphere-viewer/core";
import { ArrowRight, Hand, Loader2, Move3d, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type HeroScene = { id: string; label: string; src: string; defaultYaw: number };

type Status = "poster" | "loading" | "live";

function canRun360() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Full-screen hero: a real 360° room shot by SpotVibe slowly pans behind the headline (plain CSS,
 * no download), and turns into a live drag-to-look-around viewer — started
 * automatically on desktop, or with one tap on phones.
 */
export function Hero360({ scenes }: { scenes: HeroScene[] }) {
  const [activeId, setActiveId] = useState(scenes[0]?.id);
  const [status, setStatus] = useState<Status>("poster");
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<PsvViewer | null>(null);
  const active = scenes.find((s) => s.id === activeId) ?? scenes[0];

  const stop = useCallback(() => {
    viewerRef.current?.destroy();
    viewerRef.current = null;
    setStatus("poster");
  }, []);

  const start = useCallback(async () => {
    if (viewerRef.current || !containerRef.current || !active || !canRun360()) return;
    setStatus("loading");
    try {
      const { Viewer, AutorotatePlugin } = await import("@/components/panorama/psv-loader");
      if (!containerRef.current) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const viewer = new Viewer({
        container: containerRef.current,
        panorama: active.src,
        defaultYaw: `${active.defaultYaw}deg`,
        defaultPitch: "-2deg",
        defaultZoomLvl: 15,
        navbar: false,
        // Keep page scrolling working: the wheel scrolls the page, not the viewer.
        mousewheel: false,
        touchmoveTwoFingers: false,
        loadingTxt: "",
        plugins: reduceMotion
          ? []
          : [[AutorotatePlugin, { autostartDelay: 400, autostartOnIdle: true, autorotateSpeed: "0.8rpm", autorotatePitch: "-2deg" }]],
      });
      viewerRef.current = viewer;
      viewer.addEventListener("ready", () => setStatus("live"), { once: true });
      viewer.addEventListener("panorama-error", () => stop());
    } catch {
      setStatus("poster");
    }
  }, [active, stop]);

  // Desktop with a mouse: start the live 360° view once the page has settled.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!wide || reduce || saveData) return;
    const t = window.setTimeout(() => void start(), 1500);
    return () => window.clearTimeout(t);
    // Run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => viewerRef.current?.destroy(), []);

  const pick = (scene: HeroScene) => {
    setActiveId(scene.id);
    void viewerRef.current?.setPanorama(scene.src, {
      position: { yaw: `${scene.defaultYaw}deg`, pitch: "-2deg" },
      transition: { speed: 900, rotation: false, effect: "fade" },
      showLoader: false,
    });
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-midnight-950 text-white h-[calc(100svh-4.5rem)] max-h-[1000px]"
    >
      {/* Slowly panning 360° room (CSS only), shown until the live viewer is ready. */}
      {active && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 -z-20 overflow-hidden transition-opacity duration-700",
            status === "live" && "opacity-0",
          )}
        >
          <div className="absolute top-1/2 left-0 flex h-[170%] w-max -translate-y-1/2 animate-pano-pan">
            {/* eslint-disable-next-line @next/next/no-img-element -- equirectangular strip, sized by height */}
            <img src={posterOf(active.src)} alt="" className="h-full w-auto max-w-none" fetchPriority="high" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={posterOf(active.src)} alt="" className="h-full w-auto max-w-none" />
          </div>
        </div>
      )}

      {/* Live 360° viewer. */}
      <div
        ref={containerRef}
        className={cn(
          "absolute inset-0 -z-10 transition-opacity duration-700 [&_.psv-container]:bg-transparent",
          status === "live" ? "opacity-100" : "opacity-0",
        )}
        aria-label={status === "live" ? `360° view shot by SpotVibe: ${active?.label}. Drag to look around.` : undefined}
        role={status === "live" ? "application" : undefined}
      />

      {/* Shade so the headline stays readable over any scene. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(4_10_23/0.92)_0%,rgb(4_10_23/0.55)_38%,rgb(4_10_23/0.15)_70%,rgb(4_10_23/0.45)_100%)]"
      />

      <div className="pointer-events-none container-page w-full pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-3xl animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-mint-200 ring-1 ring-white/15 backdrop-blur">
            <Move3d aria-hidden className="size-3.5" />
            360° Google Maps tours · Delhi NCR
          </p>
          <h1
            id="hero-heading"
            className="mt-5 text-[2.75rem] leading-[1.02] font-semibold tracking-tight sm:text-7xl lg:text-[5.5rem]"
          >
            Feel the place
            <br />
            <span className="text-mint-300">before you go.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-200 sm:text-xl">
            We shoot your space in 360° and put it live on Google Maps, so customers can step inside
            before they visit.
          </p>
          <div className="pointer-events-auto mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact#enquiry" size="lg">
              Book a shoot
              <ArrowRight aria-hidden />
            </ButtonLink>
            <ButtonLink href="/work" size="lg" variant="ghostLight">
              See our shoots
            </ButtonLink>
          </div>
        </div>

        {/* 360° controls */}
        <div className="pointer-events-auto mt-10 flex flex-wrap items-center gap-2 lg:absolute lg:right-[max(1.5rem,calc((100%-80rem)/2+1.5rem))] lg:top-8 lg:mt-0 lg:justify-end">
          {status === "live" ? (
            <>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-midnight-950/60 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/15 backdrop-blur">
                <Hand aria-hidden className="size-3.5 text-mint-300" /> Drag to look around
              </span>
              {scenes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => pick(s)}
                  aria-pressed={s.id === activeId}
                  className={cn(
                    "h-9 rounded-full px-3.5 text-xs font-semibold ring-1 backdrop-blur transition",
                    s.id === activeId
                      ? "bg-mint-400 text-midnight-950 ring-mint-400"
                      : "bg-midnight-950/50 text-white ring-white/20 hover:bg-midnight-950/70",
                  )}
                >
                  {s.label}
                </button>
              ))}
              <button
                type="button"
                onClick={stop}
                aria-label="Close 360° view"
                className="inline-flex size-9 items-center justify-center rounded-full bg-midnight-950/50 text-white ring-1 ring-white/20 backdrop-blur hover:bg-midnight-950/70 lg:hidden"
              >
                <X aria-hidden className="size-4" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => void start()}
              disabled={status === "loading"}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20 disabled:opacity-80"
            >
              {status === "loading" ? (
                <Loader2 aria-hidden className="size-4 animate-spin" />
              ) : (
                <Move3d aria-hidden className="size-4 text-mint-300" />
              )}
              {status === "loading" ? "Loading 360°…" : "Look around in 360°"}
            </button>
          )}
          <span className="w-full text-[11px] text-slate-300 lg:w-auto">Shot by SpotVibe</span>
        </div>
      </div>
    </section>
  );
}
