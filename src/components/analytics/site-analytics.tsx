"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Anonymous, first-party analytics: records page views and clicks on links and
 * buttons, and sends them to /api/track (stored in Supabase). No cookies, no
 * personal data, no third-party scripts. Visitors who send Do Not Track or
 * Global Privacy Control are not tracked.
 *
 * Add data-track="Name" to any element to give its clicks a clearer label.
 */

const ENDPOINT = "/api/track";

type TrackEvent = {
  type: "page_view" | "click";
  path: string;
  label?: string;
  href?: string;
  element?: "a" | "button";
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};

function optedOut() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.doNotTrack === "1" || nav.globalPrivacyControl === true;
}

function randomId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

function storedId(storage: "local" | "session", key: string) {
  try {
    const store = storage === "local" ? window.localStorage : window.sessionStorage;
    let id = store.getItem(key);
    if (!id) {
      id = randomId();
      store.setItem(key, id);
    }
    return id;
  } catch {
    return null; // private mode or storage blocked: send without an id
  }
}

function send(event: TrackEvent) {
  const payload = JSON.stringify({
    ...event,
    visitorId: storedId("local", "sv_vid"),
    sessionId: storedId("session", "sv_sid"),
    screenWidth: window.innerWidth,
  });
  try {
    const blob = new Blob([payload], { type: "application/json" });
    if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, blob)) return;
  } catch {
    /* fall through to fetch */
  }
  fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => {});
}

function clickLabel(el: HTMLElement) {
  const explicit = el.getAttribute("data-track") || el.getAttribute("aria-label");
  const raw = explicit || el.innerText || el.textContent || "";
  return raw.replace(/\s+/g, " ").trim().slice(0, 200);
}

export function SiteAnalytics() {
  const pathname = usePathname();
  const firstView = useRef(true);

  // Page views: on first load and on every client-side navigation.
  useEffect(() => {
    if (!pathname || optedOut()) return;
    const params = new URLSearchParams(window.location.search);
    const referrer = firstView.current ? document.referrer : undefined;
    firstView.current = false;
    send({
      type: "page_view",
      path: pathname,
      referrer: referrer && !referrer.startsWith(window.location.origin) ? referrer : undefined,
      utmSource: params.get("utm_source") ?? undefined,
      utmMedium: params.get("utm_medium") ?? undefined,
      utmCampaign: params.get("utm_campaign") ?? undefined,
    });
  }, [pathname]);

  // Clicks on links, buttons and anything marked data-track.
  useEffect(() => {
    if (optedOut()) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>("a, button, [data-track]");
      if (!el) return;
      // Skip clicks inside the 360° viewer's own controls.
      if (el.closest(".psv-container")) return;
      const isLink = el.tagName === "A";
      send({
        type: "click",
        path: window.location.pathname,
        label: clickLabel(el),
        href: isLink ? (el as HTMLAnchorElement).href : undefined,
        element: isLink ? "a" : el.tagName === "BUTTON" ? "button" : undefined,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
