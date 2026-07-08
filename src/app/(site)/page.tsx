import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  
  title: "Learn Chinese in China — A Practical Guide",
  description: "Honest, practical guidance for learning Mandarin in China. Compare cities, student visas, language schools, and budgets from real student experiences.",
  openGraph: {
    images: [{ url: "/og/home.png", width: 1200, height: 630 }],
  },
};

import { JsonLd } from "@/components/json-ld";
import { HeroHome } from "@/components/sections/hero-home";
import { JourneyFlow } from "@/components/sections/journey-flow";
import { FeaturedGuides } from "@/components/sections/featured-guides";
import { TrustAbout } from "@/components/sections/trust-about";
import { LatestBlog } from "@/components/sections/latest-blog";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Red Panda Guide",
          url: "https://redpandaguide.com",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://redpandaguide.com/?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <HeroHome />
      <JourneyFlow />
      <FeaturedGuides />
      <TrustAbout />
      <LatestBlog />
    </>
  );
}
