import type { Metadata } from "next";
import { FaqCompact } from "@/components/home/faq-compact";
import { FinalCta } from "@/components/home/final-cta";
import { Hero360 } from "@/components/home/hero-360";
import { IndustriesStrip } from "@/components/home/industries-strip";
import { PricingSection } from "@/components/home/pricing-section";
import { StepsSection } from "@/components/home/steps-section";
import { RecentShoots } from "@/components/shoots/recent-shoots";
import { InstagramReels } from "@/components/social/instagram-reels";
import { LinkedInPosts } from "@/components/social/linkedin-posts";
import { preload } from "react-dom";
import { posterOf } from "@/lib/panorama";
import { ListingCheckBanner } from "@/components/home/listing-check-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { samplePanoramas } from "@/content/samples";
import { siteConfig } from "@/content/site";
import { pageMetadata, samplePhotosJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `360° Google Maps Virtual Tours in Delhi NCR | ${siteConfig.name}`,
  description:
    "SpotVibe shoots your café, restaurant, gym, hostel, salon or office in 360° and puts it live on Google Maps in about a week. From ₹199 to book, no monthly fees. Delhi, Gurugram, Noida.",
  path: "/",
  absoluteTitle: true,
});


export default function HomePage() {
  preload(posterOf(samplePanoramas[0].src), { as: "image", fetchPriority: "high" });
  const scenes = samplePanoramas.map(({ id, label, src, defaultYaw }) => ({ id, label, src, defaultYaw }));
  return (
    <>
      <Hero360 scenes={scenes} />
      <RecentShoots />
      <ListingCheckBanner />
      <InstagramReels hideWhenEmpty />
      <LinkedInPosts />
      <StepsSection />
      <PricingSection />
      <IndustriesStrip />
      <FaqCompact />
      <JsonLd data={samplePhotosJsonLd()} />
      <FinalCta />
    </>
  );
}
