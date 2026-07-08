import type { Metadata } from "next";
import ClientPage from "./page-client";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  alternates: { canonical: "/cities/" },
  
  title: "City Guides: Choose Your City",
  description: "Honest comparisons of cost, lifestyle, and language environment across 8 Chinese cities. Find the best place to study Mandarin for your budget and goals.",
  openGraph: {
    images: [{ url: "/og/cities.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://redpandaguide.com/" },
            { "@type": "ListItem", position: 2, name: "Cities" },
          ],
        }}
      />
      <ClientPage />
    </>
  );
}
