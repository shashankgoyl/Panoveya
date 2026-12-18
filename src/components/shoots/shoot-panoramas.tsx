"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Viewer as PsvViewer } from "@photo-sphere-viewer/core";
import { Hand, Loader2, Move3d } from "lucide-react";
import type { ShootPanorama } from "@/lib/shoots";
import { cn } from "@/lib/utils";

type Status = "poster" | "loading" | "live";

/** The shoot's 360° photos: a poster strip that turns into a drag-to-look-around viewer on tap. */
export function ShootPanoramas({ businessName, panoramas }: { businessName: string; panoramas: ShootPanorama[] }) {
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<Status>("poster");
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<PsvViewer | null>(null);
  const active = panoramas[index] ?? panoramas[0];

  const start = useCallback(async () => {
    if (viewerRef.current || !containerRef.current || !active) return;
    setStatus("loading");
    try {
      const { Viewer } = await import("@/components/panorama/psv-loader");
      if (!containerRef.current) return;
      const viewer = new Viewer({
        container: containerRef.current,
        panorama: active.src,
        defaultYaw: `${active.defaultYaw ?? 0}deg`,
        defaultZoomLvl: 20,
        navbar: ["zoom", "fullscreen"],
        mousewheel: false,
        touchmoveTwoFingers: false,
        loadingTxt: "",
      });
      viewerRef.current = viewer;
      viewer.addEventListener("ready", () => setStatus("live"), { once: true });
      viewer.addEventListener("panorama-error", () => {
        viewer.destroy();
        viewerRef.current = null;
        setStatus("poster");
      });
    } catch {
      setStatus("poster");
    }
  }, [active]);

  useEffect(() => () => viewerRef.current?.destroy(), []);

  const pick = (i: number) => {
    setIndex(i);
    const p = panoramas[i];
    if (viewerRef.current && p) {
      void viewerRef.current.setPanorama(p.src, {
        position: { yaw: `${p.defaultYaw ?? 0}deg`, pitch: 0 },
        transition: { speed: 700, rotation: false, effect: "fade" },
      });
    }
  };

  if (!active) return null;

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-midnight-950 ring-1 ring-midnight-900/10">
        {status !== "live" && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- equirectangular poster, cropped by CSS */}
            <img
              src={active.src}
              alt={`${businessName}: ${active.label}, 360° photo`}
              className="absolute inset-0 size-full object-cover"
              loading="lazy"
            />
            <button
              type="button"
              onClick={() => void start()}
              className="absolute inset-0 flex items-center justify-center bg-midnight-950/35 transition hover:bg-midnight-950/25"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-midnight-950 shadow-xl">
                {status === "loading" ? (
                  <Loader2 aria-hidden className="size-4 animate-spin" />
                ) : (
                  <Move3d aria-hidden className="size-4" />
                )}
                Look around in 360°
              </span>
            </button>
          </>
        )}
        <div
          ref={containerRef}
          className={cn("absolute inset-0 transition-opacity", status === "live" ? "opacity-100" : "pointer-events-none opacity-0")}
          role={status === "live" ? "application" : undefined}
          aria-label={status === "live" ? `${businessName}: ${active.label}. Drag to look around.` : undefined}
        />
        {status === "live" && (
          <p className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-midnight-950/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
            <Hand aria-hidden className="size-3.5" /> Drag to look around
          </p>
        )}
      </div>
      {panoramas.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a spot">
          {panoramas.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => pick(i)}
              aria-pressed={i === index}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-semibold ring-1 transition",
                i === index
                  ? "bg-midnight-950 text-white ring-midnight-950"
                  : "bg-white text-ink-900 ring-midnight-900/10 hover:ring-mint-600",
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}
      <p className="mt-3 text-sm text-ink-500">Real 360° photos shot by SpotVibe. Faces are blurred.</p>
    </div>
  );
}
