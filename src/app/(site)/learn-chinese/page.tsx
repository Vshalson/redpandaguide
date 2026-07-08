import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/" },
  
  title: "How to Learn Chinese",
  description: "Online versus in-person, group versus one-on-one classes, HSK prep guides, and realistic learning timelines to help you learn Mandarin effectively and honestly.",
  openGraph: {
    images: [{ url: "/og/learn-chinese.png", width: 1200, height: 630 }],
  },
};

import { JsonLd } from "@/components/json-ld";
import { PillarHero } from "@/components/sections/pillar-hero";
import { GuideCard } from "@/components/ui/guide-card";
import { TocSidebar } from "@/components/ui/toc-sidebar";

const subGuides = [
  {
    href: "/learn-chinese/online-vs-in-person/",
    title: "Online vs In-Person Learning",
    description: "Which format actually works better for Mandarin? The honest pros and cons of each.",
  },
  {
    href: "/learn-chinese/hours-per-week/",
    title: "How Many Hours Per Week?",
    description: "The realistic study schedules that lead to fluency — and the ones that don't.",
  },
  {
    href: "/learn-chinese/how-long-to-get-conversational/",
    title: "How Long to Get Conversational?",
    description: "Timelines based on real student data, not marketing claims.",
  },
];

const tocItems = [
  { label: "Overview", href: "#overview", active: true },
  { label: "Online vs In-Person", href: "/learn-chinese/online-vs-in-person/" },
  { label: "Hours Per Week", href: "/learn-chinese/hours-per-week/" },
  { label: "How Long to Conversational", href: "/learn-chinese/how-long-to-get-conversational/" },
  { label: "HSK Guide", href: "/learn-chinese/hsk-guide/" },
];

export default function LearnChinesePage() {
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://redpandaguide.com/" },
            { "@type": "ListItem", position: 2, name: "Learn Chinese" },
          ],
        }}
      />
      <PillarHero
        headline="How to Learn Chinese"
        subheadline="Online or in-person, group or 1-on-1 — here's what actually works."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learn Chinese" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex gap-12">
          <TocSidebar items={tocItems} />

          <div className="flex-1 min-w-0 max-w-3xl">
            <section id="overview" className="mb-16">
              <p className="text-lg text-warm-gray leading-relaxed mb-6">
                Learning Mandarin is a marathon, not a sprint. The method you choose — online tutors,
                group classes, self-study apps, or full immersion — will shape not just how fast you
                learn, but how confident you feel using the language in real life.
              </p>
              <p className="text-lg text-warm-gray leading-relaxed">
                I've tried most of these approaches myself. Some were worth every penny. Others were
                a waste of time. Here's what I wish someone had told me from day one.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-charcoal mb-8">Guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {subGuides.map((guide) => (
                  <GuideCard key={guide.href} {...guide} />
                ))}
              </div>
              <GuideCard
                href="/learn-chinese/hsk-guide/"
                title="The Complete HSK Guide"
                description="Everything about HSK levels, what they mean for visas and jobs, and how to prepare efficiently."
                featured
              />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
