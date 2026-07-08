import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/cost-of-learning-chinese/" },
  
  title: "Cost of Learning Chinese",
  description: "Full breakdown of tuition, apps, tutoring, textbooks, and exam fees. How much it really costs to learn Mandarin as a foreign language student in 2026.",
  openGraph: {
    images: [{ url: "/og/learn-chinese/cost-of-learning-chinese.png", width: 1200, height: 630 }],
  },
  robots: { index: false, follow: false },
};

import { ContentPage } from "@/components/sections/content-page";

export default function Page() {
  return (
    <ContentPage
      headline="Cost of Learning Chinese"
      subheadline="A full breakdown of what you'll spend on classes, materials, and exams."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Learn Chinese", href: "/learn-chinese/" }, { label: "Cost" }]}
    >
      <p className="text-lg text-warm-gray leading-relaxed mb-6">
        Learning Chinese can cost anywhere from $0 to $50,000 depending on your approach. Here's the honest breakdown so you can budget realistically.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">Self-Study ($0–$500/year)</h2>
      <p className="text-warm-gray leading-relaxed mb-4">
        Free apps, YouTube channels, and library books can get you to HSK 2. After that, you'll need paid resources. Expect to spend $100–300 on textbooks, flashcard apps, and occasional tutoring.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">Online Tutors ($1,000–$3,000/year)</h2>
      <p className="text-warm-gray leading-relaxed mb-4">
        Three 1-hour sessions per week at $15/hour costs $2,340 per year. This is the most cost-effective path for serious learners who can't move to China.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">In-China Immersion ($8,000–$20,000/year)</h2>
      <p className="text-warm-gray leading-relaxed">
        Tuition ($3,000–$8,000), rent ($3,000–$6,000), food ($2,000–$4,000), plus flights and visa costs. Expensive, but nothing accelerates learning like living where the language is spoken.
      </p>
    </ContentPage>
  );
}
