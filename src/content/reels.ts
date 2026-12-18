/**
 * Instagram reels shown on the website (newest first). Paste the reel's link,
 * e.g. "https://www.instagram.com/reel/ABC123xyz/". They play right on the page.
 */
export const instagramReels: string[] = [
  "https://www.instagram.com/reel/DhDzB-7y4u4/",
  "https://www.instagram.com/reel/DhCjn8VyHvr/",
  "https://www.instagram.com/reel/DhBH3YmyOU3/",
  "https://www.instagram.com/reel/Dg_3tjBSFZI/",
  "https://www.instagram.com/reel/Dg_roOLSrKZ/",
  "https://www.instagram.com/reel/Dg-5ndwSNYd/",
  "https://www.instagram.com/reel/Dg-bLyPy9tY/",
];

export const companyInstagram = { handle: "spotvibe360", url: "https://www.instagram.com/spotvibe360/" };

/** Instagram's embed address for a reel or post link; null for anything else. */
export function reelEmbedSrc(link: string) {
  try {
    const url = new URL(link);
    if (!/(^|\.)instagram\.com$/.test(url.hostname)) return null;
    const match = url.pathname.match(/^\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/);
    if (!match) return null;
    const kind = match[1] === "reels" ? "reel" : match[1];
    return `https://www.instagram.com/${kind}/${match[2]}/embed/`;
  } catch {
    return null;
  }
}
