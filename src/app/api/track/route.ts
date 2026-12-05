import { z } from "zod";
import { clientKey } from "@/lib/leads/guards";
import { getSupabaseAdmin } from "@/lib/supabase/server";

/**
 * Receives anonymous page-view and click events from the browser and stores
 * them in the Supabase `site_events` table. No IP address or personal data is
 * stored. Always answers 204 so the browser never waits or retries.
 */

const text = (max: number) =>
  z
    .string()
    .trim()
    .max(max * 4)
    .transform((s) => s.slice(0, max))
    .optional()
    .nullable();

const eventSchema = z.object({
  type: z.enum(["page_view", "click"]),
  path: z.string().trim().min(1).max(500).startsWith("/"),
  label: text(200),
  href: text(1000),
  element: z.enum(["a", "button"]).optional().nullable(),
  referrer: text(1000),
  utmSource: text(100),
  utmMedium: text(100),
  utmCampaign: text(150),
  visitorId: text(64),
  sessionId: text(64),
  screenWidth: z.number().int().min(0).max(20000).optional().nullable(),
});

const BOT_UA = /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|monitor|facebookexternalhit|whatsapp/i;

// Best-effort per-instance limit: 120 events per minute per connection.
const WINDOW_MS = 60_000;
const MAX_EVENTS = 120;
const hits = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_EVENTS) return true;
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

function deviceFrom(ua: string, width?: number | null) {
  if (/ipad|tablet/i.test(ua) || (width && width >= 600 && width < 1024 && /mobile|android/i.test(ua)))
    return "tablet";
  if (/mobi|iphone|android/i.test(ua)) return "mobile";
  return "desktop";
}

const done = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return done();

  const ua = request.headers.get("user-agent") ?? "";
  if (!ua || BOT_UA.test(ua)) return done();
  if (limited(clientKey(request.headers))) return done();

  let body: unknown;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return done();
  }
  const parsed = eventSchema.safeParse(body);
  if (!parsed.success) return done();
  const e = parsed.data;

  const city = request.headers.get("x-vercel-ip-city");
  const { error } = await supabase.from("site_events").insert({
    event_type: e.type,
    path: e.path,
    label: e.label || null,
    href: e.href || null,
    element: e.element ?? null,
    referrer: e.referrer || null,
    utm_source: e.utmSource || null,
    utm_medium: e.utmMedium || null,
    utm_campaign: e.utmCampaign || null,
    visitor_id: e.visitorId || null,
    session_id: e.sessionId || null,
    device: deviceFrom(ua, e.screenWidth),
    country: request.headers.get("x-vercel-ip-country"),
    city: city ? safeDecode(city) : null,
    screen_width: e.screenWidth ?? null,
  });
  if (error) console.error(`[track] Supabase insert failed: ${error.message}`);
  return done();
}

function safeDecode(s: string) {
  try {
    return decodeURIComponent(s).slice(0, 100);
  } catch {
    return s.slice(0, 100);
  }
}
