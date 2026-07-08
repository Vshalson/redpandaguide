import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/group-vs-one-on-one/" },
  
  title: "Group vs One-on-One Chinese Classes",
  description: "Group classes offer lower costs and social practice. Private tutoring provides faster progress and flexibility. Which fits your learning style and budget?",
  openGraph: {
    images: [{ url: "/og/learn-chinese/group-vs-one-on-one.png", width: 1200, height: 630 }],
  },
  robots: { index: false, follow: false },
};

import { ContentPage } from "@/components/sections/content-page";

export default function Page() {
  return (
    <ContentPage
      headline="Group vs One-on-One Classes"
      subheadline="How class size affects your progress, confidence, and wallet."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Learn Chinese", href: "/learn-chinese/" }, { label: "Group vs One-on-One" }]}
    >
      <p className="text-lg text-warm-gray leading-relaxed mb-6">
        Group classes cost less and create a social environment. One-on-one classes move at your pace and target your weaknesses. Most students benefit from a mix.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">Group Classes</h2>
      <p className="text-warm-gray leading-relaxed mb-4">
        Typical group sizes in China range from 4 to 12 students. Smaller groups are better — you get more speaking time and the teacher can give individual attention. Groups also force you to speak in front of others, which builds confidence faster than private lessons.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">One-on-One Classes</h2>
      <p className="text-warm-gray leading-relaxed mb-4">
        Private tutors cost 2–3x more per hour but deliver 3–5x more speaking time. You also control the pace. If you struggle with tones, you can spend an entire week on them without slowing down classmates.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">Cost Comparison</h2>
      <p className="text-warm-gray leading-relaxed">
        In China, group classes average $5–10 per hour. One-on-one classes range from $15–40 per hour depending on the teacher's experience and your city. Online one-on-one classes can be as low as $8–15 per hour.
      </p>
    </ContentPage>
  );
}
