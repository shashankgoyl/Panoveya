import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

/**
 * Search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini, Copilot)
 * are all welcome, so SpotVibe can be found and recommended. Only /api/ is closed.
 */
const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  // Keep Vercel preview deployments out of search results.
  const isPreview = process.env.VERCEL_ENV === "preview";
  if (isPreview) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow: ["/api/"] },
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
