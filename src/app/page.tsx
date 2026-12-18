import type { Metadata } from "next";
import { FaqCompact } from "@/components/home/faq-compact";
import { FinalCta } from "@/components/home/final-cta";
import { Hero360 } from "@/components/home/hero-360";
import { IndustriesStrip } from "@/components/home/industries-strip";
import { StepsSection } from "@/components/home/steps-section";
import { RecentShoots } from "@/components/shoots/recent-shoots";
import { InstagramReels } from "@/components/social/instagram-reels";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `360° Google Maps Virtual Tours in Delhi NCR | ${siteConfig.name}`,
  description:
    "SpotVibe shoots your café, restaurant, gym, hostel, salon or office in 360° and puts it live on Google Maps in about a week. From ₹199 to book, no monthly fees. Delhi, Gurugram, Noida.",
  path: "/",
  absoluteTitle: true,
});

/** Real 360° photos shot by SpotVibe (faces blurred), shown in the homepage hero. */
const HERO_SCENES = [
  { id: "cafe-bar", label: "Café bar", src: "/panoramas/spotvibe-cafe-bar.jpg", defaultYaw: 0 },
  { id: "cafe-dining", label: "Dining room", src: "/panoramas/spotvibe-cafe-dining.jpg", defaultYaw: 10 },
];

export default function HomePage() {
  const scenes = HERO_SCENES;
  return (
    <>
      <Hero360 scenes={scenes} />
      <RecentShoots />
      <InstagramReels hideWhenEmpty />
      <StepsSection />
      <IndustriesStrip />
      <FaqCompact />
      <FinalCta />
    </>
  );
}
