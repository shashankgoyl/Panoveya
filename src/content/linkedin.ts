/**
 * LinkedIn posts shown on the website (newest first). Paste the post's
 * "urn:li:share:…" or "urn:li:activity:…" id, found in the post's embed code
 * or behind its share link.
 */
export const linkedinPosts: string[] = ["urn:li:share:7539523409937084416"];

export const companyLinkedIn = { name: "SpotVibe", url: "https://www.linkedin.com/company/spotvibe360/" };

/** LinkedIn's embed address for a post id; null if it isn't one. */
export function linkedinEmbedSrc(urn: string) {
  return /^urn:li:(share|activity|ugcPost):\d+$/.test(urn)
    ? `https://www.linkedin.com/embed/feed/update/${urn}?collapsed=1`
    : null;
}
