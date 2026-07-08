import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/hours-per-week/" },
  
  title: "How Many Hours Per Week to Study Chinese",
  description: "Realistic study schedules from 5 to 40 hours per week with honest timelines. How much time you actually need to reach conversational fluency in Mandarin.",
  openGraph: {
    images: [{ url: "/og/learn-chinese/hours-per-week.png", width: 1200, height: 630 }],
  },
};

import { JsonLd } from "@/components/json-ld";
import { ContentPage } from "@/components/sections/content-page";

export default function Page() {
  return (
    <ContentPage
      headline="How Many Hours Per Week?"
      subheadline="The realistic study schedules that lead to fluency — and the ones that don't."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Learn Chinese", href: "/learn-chinese/" }, { label: "Hours Per Week" }]}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://redpandaguide.com/" },
            { "@type": "ListItem", position: 2, name: "Learn Chinese", item: "https://redpandaguide.com/learn-chinese/" },
            { "@type": "ListItem", position: 3, name: "Hours Per Week" },
          ],
        }}
      />
      <p className="text-lg text-warm-gray leading-relaxed mb-6">
        The number of hours you study each week is the single biggest predictor of how fast you'll learn Chinese. But more is not always better — consistency matters more than intensity.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">The Minimum Effective Dose</h2>
      <p className="text-warm-gray leading-relaxed mb-4">
        Research and my own experience suggest 10 hours per week is the floor for meaningful progress. Below that, you spend too much time reviewing what you forgot since last session.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">The Sweet Spot</h2>
      <p className="text-warm-gray leading-relaxed mb-4">
        20–25 hours per week produces excellent results for most learners. This typically means 3–4 hours of class plus 1–2 hours of self-study daily. At this pace, you can reach HSK 4 in 12–18 months.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">Full Immersion</h2>
      <p className="text-warm-gray leading-relaxed">
        Studying 30+ hours per week in China — classes plus immersion — is the fastest path. Students at this intensity often reach conversational fluency in 6–12 months. But burnout is real. Build in rest days.
      </p>
    </ContentPage>
  );
}
