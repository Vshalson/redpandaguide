import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/hsk-guide/" },
  
  title: "HSK Guide: Levels, Visas & Careers",
  description: "Complete guide to the HSK Mandarin exam: what it is, how the six levels work, how to prepare effectively, and how your score affects visas and job prospects.",
  openGraph: {
    images: [{ url: "/og/learn-chinese/hsk-guide.png", width: 1200, height: 630 }],
  },
};
import { JsonLd } from "@/components/json-ld";
import { ContentPage } from "@/components/sections/content-page";
import { GuideCard } from "@/components/ui/guide-card";

const guides = [
  { href: "/learn-chinese/hsk-guide/what-is-hsk/", title: "What Is HSK?", description: "The official Chinese proficiency test explained in plain English." },
  { href: "/learn-chinese/hsk-guide/hsk-levels-explained/", title: "HSK Levels Explained", description: "What each level means in real-world terms." },
  { href: "/learn-chinese/hsk-guide/hsk-and-visas/", title: "HSK and Visas", description: "Which HSK level you need for different visa types." },
  { href: "/learn-chinese/hsk-guide/career-opportunities/", title: "Career Opportunities", description: "How HSK certification affects your job prospects." },
  { href: "/learn-chinese/hsk-guide/how-to-prepare/", title: "How to Prepare", description: "Study strategies and resources that actually work." },
];

export default function Page() {
  return (
    <ContentPage
      headline="HSK Guide"
      subheadline="Everything about HSK levels, what they mean for visas and jobs, and how to prepare efficiently."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Learn Chinese", href: "/learn-chinese/" }, { label: "HSK Guide" }]}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://redpandaguide.com/" },
            { "@type": "ListItem", position: 2, name: "Learn Chinese", item: "https://redpandaguide.com/learn-chinese/" },
            { "@type": "ListItem", position: 3, name: "HSK Guide" },
          ],
        }}
      />
      <p className="text-lg text-warm-gray leading-relaxed mb-6">
        The HSK (Hanyu Shuiping Kaoshi) is China's official Mandarin proficiency test. Whether you need it for a visa, a job, or personal satisfaction, understanding the system saves you time and money.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-6">Topics</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {guides.map((g) => <GuideCard key={g.href} {...g} />)}
      </div>
    </ContentPage>
  );
}
