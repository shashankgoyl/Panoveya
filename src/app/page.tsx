import type { Metadata } from "next";
import { FinalCta } from "@/components/home/final-cta";
import { Hero360 } from "@/components/home/hero-360";
import { IndustriesStrip } from "@/components/home/industries-strip";
import { StepsSection } from "@/components/home/steps-section";
import { RecentShoots } from "@/components/shoots/recent-shoots";
import { InstagramReels } from "@/components/social/instagram-reels";
import { panoramaScenes } from "@/content/panoramas";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `${siteConfig.name} — 360° Google Maps Tours for Cafés, Gyms, Hostels & Businesses`,
  description:
    "SpotVibe shoots your café, gym, hostel, salon or office in 360° and puts it live on Google Maps, so customers can step inside before they visit. Delhi NCR.",
  path: "/",
  absoluteTitle: true,
});

const HERO_SCENES = ["cafe", "banquet-hall", "heritage-loft"];
const SHORT_LABEL: Record<string, string> = { cafe: "Café", "banquet-hall": "Banquet hall", "heritage-loft": "Loft" };

export default function HomePage() {
  const scenes = HERO_SCENES.flatMap((id) => {
    const s = panoramaScenes.find((p) => p.id === id);
    return s ? [{ id: s.id, label: SHORT_LABEL[id] ?? s.label, src: s.src, defaultYaw: s.defaultYaw }] : [];
  });
  return (
    <>
      <Hero360 scenes={scenes} />
      <RecentShoots />
      <InstagramReels hideWhenEmpty />
      <StepsSection />
      <IndustriesStrip />
      <FinalCta />
    </>
  );
}
