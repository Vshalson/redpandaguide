import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/study-in-china/" },
  
  title: "Study in China",
  description: "What it is really like to live and study Mandarin in China. Budget guides, weekly schedules, immersion advantages, and advice on finding the right school.",
  openGraph: {
    images: [{ url: "/og/study-in-china.png", width: 1200, height: 630 }],
  },
};

import { JsonLd } from "@/components/json-ld";
import { PillarHero } from "@/components/sections/pillar-hero";
import { GuideCard } from "@/components/ui/guide-card";
import { TocSidebar } from "@/components/ui/toc-sidebar";

const subGuides = [
  {
    href: "/study-in-china/online-vs-in-china/",
    title: "Online vs In China",
    description: "Can you really learn Mandarin without going to China? Here's the honest comparison.",
  },
  {
    href: "/study-in-china/immersion-advantage/",
    title: "The Immersion Advantage",
    description: "Why living in China accelerates your learning beyond what any app can offer.",
  },
  {
    href: "/study-in-china/budget-guide/",
    title: "Budget Guide",
    description: "How much you'll actually spend living and studying in China as a student.",
  },
  {
    href: "/study-in-china/tuition-costs/",
    title: "Tuition Costs",
    description: "What language schools and universities charge — and what's included.",
  },
  {
    href: "/study-in-china/how-to-find-a-school/",
    title: "How to Find a School",
    description: "Red flags to avoid and questions to ask before you enroll anywhere.",
  },
];

const tocItems = [
  { label: "Overview", href: "#overview", active: true },
  { label: "Online vs In China", href: "/study-in-china/online-vs-in-china/" },
  { label: "Immersion Advantage", href: "/study-in-china/immersion-advantage/" },
  { label: "Budget Guide", href: "/study-in-china/budget-guide/" },
  { label: "Tuition Costs", href: "/study-in-china/tuition-costs/" },
  { label: "How to Find a School", href: "/study-in-china/how-to-find-a-school/" },
];

export default function StudyInChinaPage() {
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://redpandaguide.com/" },
            { "@type": "ListItem", position: 2, name: "Study in China" },
          ],
        }}
      />
      <PillarHero
        headline="Study in China"
        subheadline="What it's really like to live, learn, and navigate daily life as a language student in China."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Study in China" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex gap-12">
          <TocSidebar items={tocItems} />

          <div className="flex-1 min-w-0 max-w-3xl">
            <section id="overview" className="mb-16">
              <p className="text-lg text-warm-gray leading-relaxed mb-6">
                Studying Chinese in China is not a vacation. It's rewarding, sometimes frustrating,
                and genuinely transformative — but only if you know what you're getting into.
              </p>
              <p className="text-lg text-warm-gray leading-relaxed">
                These guides cover everything from choosing between online and in-country learning,
                to what your actual weekly schedule will look like, to how much money you'll need.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-charcoal mb-8">Guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {subGuides.map((guide) => (
                  <GuideCard key={guide.href} {...guide} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
