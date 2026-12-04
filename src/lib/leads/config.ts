import "server-only";
import { siteConfig } from "@/content/site";

/**
 * Server-side lead delivery configuration.
 * All values come from environment variables and are never sent to the browser.
 *
 * Only RESEND_API_KEY is required:
 * - LEAD_NOTIFICATION_TO defaults to the public contact email in site.ts.
 * - LEAD_NOTIFICATION_FROM defaults to Resend's shared test sender, which can
 *   deliver to the email address that owns the Resend account. Set it to an
 *   address on a domain verified in Resend to send to anyone else.
 */
export type LeadDeliveryConfig =
  | { configured: true; apiKey: string; from: string; to: string[] }
  | { configured: false; missing: string[] };

const DEFAULT_FROM = `${siteConfig.name} Website <onboarding@resend.dev>`;

export function getLeadDeliveryConfig(): LeadDeliveryConfig {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.LEAD_NOTIFICATION_FROM?.trim() || DEFAULT_FROM;
  const to = (process.env.LEAD_NOTIFICATION_TO || siteConfig.contact.email || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const missing: string[] = [];
  if (!apiKey) missing.push("RESEND_API_KEY");
  if (to.length === 0) missing.push("LEAD_NOTIFICATION_TO");

  if (missing.length > 0 || !apiKey) return { configured: false, missing };
  return { configured: true, apiKey, from, to };
}
