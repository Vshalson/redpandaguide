import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/online-vs-in-person/" },
  
  title: "Online vs In-Person Chinese Classes",
  description: "Which format is better for learning Mandarin? Compare flexibility, cost, speaking practice hours, and learning outcomes for online versus in-person study.",
  openGraph: {
    images: [{ url: "/og/learn-chinese/online-vs-in-person.png", width: 1200, height: 630 }],
  },
};

import { JsonLd } from "@/components/json-ld";
import { ContentPage } from "@/components/sections/content-page";

export default function Page() {
  return (
    <ContentPage
      headline="Online vs In-Person Learning"
      subheadline="Which format actually works better for Mandarin? The honest pros and cons of each."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Learn Chinese", href: "/learn-chinese/" }, { label: "Online vs In-Person" }]}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://redpandaguide.com/" },
            { "@type": "ListItem", position: 2, name: "Learn Chinese", item: "https://redpandaguide.com/learn-chinese/" },
            { "@type": "ListItem", position: 3, name: "Online vs In-Person" },
          ],
        }}
      />
      <p className="text-lg text-warm-gray leading-relaxed mb-6">
        Both online and in-person Chinese classes have their place. The right choice depends on your budget, schedule, location, and how quickly you need to progress.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">The Case for In-Person Classes</h2>
      <p className="text-warm-gray leading-relaxed mb-4">
        In-person classes offer immediate feedback, structured accountability, and social pressure that keeps you showing up. For beginners especially, having a teacher correct your tones in real time is invaluable.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">When Online Works Better</h2>
      <p className="text-warm-gray leading-relaxed mb-4">
        Online learning shines when you need flexibility. You can study at odd hours, replay lessons, and access teachers from anywhere in the world. It is also significantly cheaper.
      </p>
      <h2 className="font-serif text-2xl text-charcoal mt-12 mb-4">My Recommendation</h2>
      <p className="text-warm-gray leading-relaxed">
        Start with in-person group classes if possible. Once you reach HSK 3, supplement with online tutors for conversation practice. The combination is hard to beat.
      </p>
    </ContentPage>
  );
}
