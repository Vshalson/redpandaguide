import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/how-long-to-get-conversational/" },
  
  title: "How Long to Get Conversational in Chinese",
  description: "Realistic timelines to conversational Mandarin based on study intensity, prior experience, immersion level, and daily practice. No marketing claims, just data.",
  openGraph: {
    images: [{ url: "/og/learn-chinese/how-long-to-get-conversational.png", width: 1200, height: 630 }],
  },
};

import { JsonLd } from "@/components/json-ld";
import { ContentPage } from "@/components/sections/content-page";

export default function Page() {
  return (
    <ContentPage
      headline="How Long to Get Conversational?"
      subheadline="Timelines based on real student data, not marketing claims."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Learn Chinese", href: "/learn-chinese/" }, { label: "How Long" }]}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://redpandaguide.com/" },
            { "@type": "ListItem", position: 2, name: "Learn Chinese", item: "https://redpandaguide.com/learn-chinese/" },
            { "@type": "ListItem", position: 3, name: "How Long" },
          ],
        }}
      />
      <p className="text-lg text-warm-gray leading-relaxed mb-6">
        "Conversational" means different things to different people. Ordering food is not the same as discussing politics. Let's break down realistic timelines by goal.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">Basic Survival (1–3 months)</h2>
      <p className="text-warm-gray leading-relaxed mb-4">
        With 15+ hours per week, you can handle restaurants, taxis, and simple shopping within 1–3 months. You'll sound like a toddler, but you'll survive.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">Functional Conversation (6–12 months)</h2>
      <p className="text-warm-gray leading-relaxed mb-4">
        At HSK 3–4 level, you can discuss daily life, explain problems, and make friends. You'll still struggle with abstract topics and fast speech.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">Professional Fluency (2–3 years)</h2>
      <p className="text-warm-gray leading-relaxed">
        HSK 5–6 plus real-world practice gets you to professional working proficiency. You can negotiate, present, and navigate bureaucracy. Most learners never reach this level because they stop before year two.
      </p>
    </ContentPage>
  );
}
