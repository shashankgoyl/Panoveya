"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Viewer as PsvViewer } from "@photo-sphere-viewer/core";
import type { MarkersPlugin as PsvMarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import { AlertTriangle, Hand, Info, Loader2, Moon, Move3d, RotateCcw, Sun } from "lucide-react";
import type { PanoramaScene } from "@/content/panoramas";
import { cn } from "@/lib/utils";
import { OPEN_SCENE_EVENT, type OpenSceneDetail } from "./panorama-events";

type Status = "idle" | "loading" | "ready" | "error";
type Lighting = "day" | "night";

/** The image, poster and caption to show for a scene in the chosen lighting. */
function viewFor(scene: PanoramaScene, lighting: Lighting) {
  const night = lighting === "night" ? scene.night : undefined;
  return {
    src: night?.src ?? scene.src,
    poster: night?.poster ?? scene.poster,
    posterAlt: night?.posterAlt ?? scene.posterAlt,
    caption: `${scene.label}${scene.night ? (night ? " · Night" : " · Day") : ""} — concept demo`,
  };
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function toMarkers(scene: PanoramaScene) {
  return scene.hotspots.map((h) => ({
    id: h.id,
    position: { yaw: `${h.yaw}deg`, pitch: `${h.pitch}deg` },
    html: `<span class="pv-hotspot" role="img" aria-label="${escapeHtml(h.title)}"></span>`,
    size: { width: 28, height: 28 },
    anchor: "center center",
    tooltip: {
      content: `<strong>${escapeHtml(h.title)}</strong><br>${escapeHtml(h.body)}`,
      position: "top center",
    },
  }));
}

export function PanoramaExperience({ scenes }: { scenes: PanoramaScene[] }) {
  const [activeId, setActiveId] = useState(scenes[0]?.id);
  const [lighting, setLighting] = useState<Lighting>("day");
  // Mirrors `lighting` for callbacks that must not be re-created on every switch.
  const lightingRef = useRef<Lighting>("day");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<PsvViewer | null>(null);
  const markersRef = useRef<PsvMarkersPlugin | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const active = scenes.find((s) => s.id === activeId) ?? scenes[0];
  const activeLighting: Lighting = active?.night ? lighting : "day";
  const view = active ? viewFor(active, activeLighting) : null;

  const applyLighting = (next: Lighting) => {
    lightingRef.current = next;
    setLighting(next);
  };

  const start = useCallback(async (scene: PanoramaScene) => {
    if (viewerRef.current || !containerRef.current) return;
    if (!hasWebGL()) {
      setStatus("error");
      setError("Your browser or device doesn't support WebGL, which is needed for the 360° viewer.");
      return;
    }
    setStatus("loading");
    setError(null);
    try {
      const { Viewer, MarkersPlugin } = await import("./psv-loader");
      if (!containerRef.current) return;
      const initial = viewFor(scene, lightingRef.current);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const viewer = new Viewer({
        container: containerRef.current,
        panorama: initial.src,
        caption: initial.caption,
        defaultYaw: `${scene.defaultYaw}deg`,
        defaultPitch: `${scene.defaultPitch ?? 0}deg`,
        defaultZoomLvl: 30,
        navbar: ["zoom", "move", "caption", "fullscreen"],
        loadingTxt: "Loading 360° scene…",
        mousewheelCtrlKey: true,
        touchmoveTwoFingers: false,
        defaultTransition: reduceMotion
          ? { speed: 0, rotation: false, effect: "fade" }
          : { speed: 900, rotation: false, effect: "fade" },
        lang: {
          zoomOut: "Zoom out",
          zoomIn: "Zoom in",
          moveUp: "Look up",
          moveDown: "Look down",
          moveLeft: "Look left",
          moveRight: "Look right",
          fullscreen: "Fullscreen",
          ctrlZoom: "Use Ctrl + scroll to zoom",
        },
        plugins: [[MarkersPlugin, { markers: toMarkers(scene) }]],
      });
      viewerRef.current = viewer;
      markersRef.current = viewer.getPlugin(MarkersPlugin) as PsvMarkersPlugin;
      viewer.addEventListener("ready", () => setStatus("ready"), { once: true });
      viewer.addEventListener("panorama-error", () => {
        setStatus("error");
        setError("This panorama couldn't be loaded. Please check your connection and try again.");
      });
    } catch (e) {
      console.error(e);
      setStatus("error");
      setError("The 360° viewer couldn't be loaded. Please check your connection and try again.");
    }
  }, []);

  const showScene = useCallback(
    async (scene: PanoramaScene, autoStart = false) => {
      setActiveId(scene.id);
      const viewer = viewerRef.current;
      if (viewer) {
        // Keep Night selected when moving between scenes that both have it.
        const next = viewFor(scene, lightingRef.current);
        markersRef.current?.clearMarkers();
        await viewer.setPanorama(next.src, {
          position: { yaw: `${scene.defaultYaw}deg`, pitch: `${scene.defaultPitch ?? 0}deg` },
          caption: next.caption,
          zoom: 30,
        });
        markersRef.current?.setMarkers(toMarkers(scene));
      } else if (autoStart) {
        void start(scene);
      }
    },
    [start],
  );

  // Allow portfolio cards elsewhere on the page to open a specific scene.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const { sceneId } = (e as CustomEvent<OpenSceneDetail>).detail;
      const scene = scenes.find((s) => s.id === sceneId);
      if (!scene) return;
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      void showScene(scene, true);
    };
    window.addEventListener(OPEN_SCENE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SCENE_EVENT, onOpen);
  }, [scenes, showScene]);

  useEffect(
    () => () => {
      viewerRef.current?.destroy();
      viewerRef.current = null;
      markersRef.current = null;
    },
    [],
  );

  /** Swap between the day and night captures while keeping the visitor's current view. */
  const switchLighting = async (next: Lighting) => {
    if (!active?.night || next === activeLighting) return;
    applyLighting(next);
    const viewer = viewerRef.current;
    if (!viewer) return;
    const target = viewFor(active, next);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      markersRef.current?.clearMarkers();
      await viewer.setPanorama(target.src, {
        caption: target.caption,
        showLoader: false,
        transition: reduceMotion ? false : { speed: 700, rotation: false, effect: "fade" },
      });
      markersRef.current?.setMarkers(toMarkers(active));
    } catch {
      // A newer switch interrupted this one; the latest request wins.
    }
  };

  const retry = () => {
    viewerRef.current?.destroy();
    viewerRef.current = null;
    setStatus("idle");
    if (active) void start(active);
  };

  if (!active || !view) return null;

  return (
    <div ref={sectionRef} className="grid gap-6 lg:grid-cols-[1fr_17rem]">
      <div>
        <div
          className="relative isolate aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-midnight-950 shadow-[var(--shadow-glow)] ring-1 ring-white/10 sm:aspect-[16/9]"
        >
          {/* Viewer mount point. PSV renders its own canvas and controls here. */}
          <div
            ref={containerRef}
            className={cn("absolute inset-0", status === "idle" && "pointer-events-none")}
            role="application"
            aria-label={`Interactive 360° view: ${active.label}${active.night ? `, ${activeLighting} lighting` : ""}. Drag or swipe to look around.`}
          />

          {active.night && (
            <div
              role="group"
              aria-label="Lighting"
              className="absolute top-3 left-3 z-10 inline-flex rounded-full bg-midnight-950/75 p-1 shadow-lg ring-1 ring-white/15 backdrop-blur sm:top-4 sm:left-4"
            >
              {(
                [
                  { mode: "day", label: "Day", Icon: Sun },
                  { mode: "night", label: "Night", Icon: Moon },
                ] as const
              ).map(({ mode, label, Icon }) => {
                const selected = activeLighting === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => void switchLighting(mode)}
                    className={cn(
                      "inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition",
                      selected
                        ? mode === "day"
                          ? "bg-amber-300 text-midnight-950"
                          : "bg-indigo-400 text-midnight-950"
                        : "text-slate-200 hover:bg-white/10 hover:text-white",
                    )}
                  >
                    <Icon aria-hidden className="size-4" />
                    {label} mode
                  </button>
                );
              })}
            </div>
          )}

          {status !== "ready" && (
            <div className="absolute inset-0">
              <Image
                src={view.poster}
                alt={view.posterAlt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-midnight-950/40 to-midnight-950/20" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 p-5 sm:p-8">
                <span className="rounded-full bg-midnight-950/70 px-3 py-1 text-xs font-semibold text-slate-200 ring-1 ring-white/15 backdrop-blur">
                  Still preview · the interactive view loads on request
                </span>
                {status === "error" ? (
                  <div className="max-w-md rounded-2xl bg-midnight-950/85 p-4 text-sm text-slate-200 ring-1 ring-red-400/30">
                    <p className="flex items-start gap-2">
                      <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0 text-red-300" />
                      <span role="alert">{error}</span>
                    </p>
                    <button
                      type="button"
                      onClick={retry}
                      className="mt-3 inline-flex items-center gap-2 font-semibold text-mint-300 hover:text-mint-200"
                    >
                      <RotateCcw aria-hidden className="size-4" /> Try again
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => void start(active)}
                    disabled={status === "loading"}
                    className="inline-flex h-12 items-center gap-2.5 rounded-full bg-mint-400 px-6 font-semibold text-midnight-950 shadow-[0_10px_30px_-8px_rgb(23_207_174/0.7)] transition hover:bg-mint-300 disabled:opacity-80"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 aria-hidden className="size-5 animate-spin" /> Loading 360° view…
                      </>
                    ) : (
                      <>
                        <Move3d aria-hidden className="size-5" /> Start the interactive 360° demo
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-3 text-sm text-slate-400">
          <p className="flex items-center gap-2">
            <Hand aria-hidden className="size-4 text-mint-300" />
            Drag or swipe to look around · pinch or Ctrl + scroll to zoom · tap the glowing points
          </p>
          <a
            href={active.credit.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-400 underline underline-offset-2 hover:text-slate-300"
          >
            Panorama: {active.credit.label}
          </a>
        </div>
      </div>

      <div>
        <p id="scene-list-label" className="text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">
          Sample scenes
        </p>
        <ul aria-labelledby="scene-list-label" className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1">
          {scenes.map((scene) => {
            const selected = scene.id === active.id;
            return (
              <li key={scene.id} className="min-w-0">
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => void showScene(scene)}
                  className={cn(
                    "flex h-full w-full min-w-0 items-center gap-2.5 rounded-xl p-2 text-left text-sm transition sm:gap-3",
                    selected
                      ? "bg-white/10 text-white ring-1 ring-mint-400/60"
                      : "text-slate-300 ring-1 ring-white/8 hover:bg-white/5 hover:text-white",
                  )}
                >
                  <span className="relative shrink-0">
                    <Image
                      src={viewFor(scene, scene.night ? lighting : "day").poster}
                      alt=""
                      width={56}
                      height={40}
                      sizes="56px"
                      className="h-10 w-14 rounded-md object-cover"
                    />
                    {scene.night && (
                      // Small corner badge so the label keeps the full width of the button.
                      <span className="absolute -right-1.5 -bottom-1.5 grid size-5 place-items-center rounded-full bg-midnight-950 text-indigo-300 ring-1 ring-white/15">
                        <Moon aria-hidden className="size-3" />
                        <span className="sr-only">Day and night views</span>
                      </span>
                    )}
                  </span>
                  <span className="min-w-0 leading-snug font-medium break-words">{scene.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 rounded-xl bg-white/5 p-4 text-sm text-slate-300 ring-1 ring-white/8">
          <p className="flex items-start gap-2">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-mint-300" />
            <span>
              <strong className="text-white">{active.label}.</strong> {active.description}
            </span>
          </p>
          {active.night && (
            <p className="mt-3 flex items-start gap-2 border-t border-white/8 pt-3 text-xs text-slate-400">
              <Moon aria-hidden className="mt-0.5 size-3.5 shrink-0 text-indigo-300" />
              <span>
                <span className="font-semibold text-slate-200">Day &amp; Night views.</span> Switch the lighting
                with the toggle on the viewer to see how the space feels after dark.{" "}
                {activeLighting === "night" && active.night.note}
              </span>
            </p>
          )}
          {active.hotspots.length > 0 && (
            <ul className="mt-3 space-y-1.5 border-t border-white/8 pt-3 text-xs text-slate-400">
              {active.hotspots.map((h) => (
                <li key={h.id}>
                  <span className="font-semibold text-slate-200">{h.title}:</span> {h.body}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
