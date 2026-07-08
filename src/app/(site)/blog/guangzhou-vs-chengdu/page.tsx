import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/guangzhou-vs-chengdu/" },
  
  title: "Guangzhou vs Chengdu: A Student's Honest Comparison",
  description: "Two years split between Guangzhou and Chengdu. Here is what actually matters when deciding where to study Mandarin in China and build your life as a student.",
  openGraph: {
    images: [{ url: "/og/blog/guangzhou-vs-chengdu.png", width: 1200, height: 630 }],
  },
};

import { JsonLd } from "@/components/json-ld";
import { ContentPage } from "@/components/sections/content-page";
import { PullQuote } from "@/components/ui/pull-quote";
import { AuthorByline } from "@/components/ui/author-byline";
import { CTABox } from "@/components/ui/cta-box";
import { CityComparisonStrip } from "@/components/ui/city-comparison-strip";

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Guangzhou vs Chengdu: A Student's Honest Comparison",
          description:
            "Two years in two cities. Here's what actually matters when you're choosing where to study Mandarin in China.",
          author: { "@type": "Person", name: "Ryan Holt" },
          datePublished: "2026-02-28",
          publisher: { "@type": "Organization", name: "Red Panda Guide" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://redpandaguide.com/" },
            { "@type": "ListItem", position: 2, name: "Blog", item: "https://redpandaguide.com/blog/" },
            { "@type": "ListItem", position: 3, name: "City Comparison" },
          ],
        }}
      />
      <ContentPage
      headline="Guangzhou vs Chengdu: A Student's Honest Comparison"
      subheadline="Two cities, two personalities. Which one fits your study style?"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "City Comparison" }]}
      tocItems={[
        { label: "Introduction", href: "#intro" },
        { label: "Cost of Living", href: "#cost" },
        { label: "Language Environment", href: "#language" },
        { label: "Daily Life", href: "#life" },
        { label: "Food", href: "#food" },
        { label: "The Verdict", href: "#verdict" },
      ]}
    >
      <AuthorByline name="Ryan Holt" role="Mandarin student in Guangzhou since March 2024" initials="RH" />

      <section id="intro" className="mb-12">
        <p className="text-warm-gray leading-relaxed mb-4">
          I spent most of my time in Foshan, a satellite city of Guangzhou, but visited Chengdu twice for extended stays. Both cities are popular with Mandarin students, but they could not be more different. This is not a "which is better" article — it is a "which is better for you" breakdown.
        </p>
        <PullQuote
          quote="Guangzhou is a business city that happens to be great for students. Chengdu is a student city that happens to have businesses."
        />
      </section>

      <section id="cost" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Cost of Living</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          On paper, Chengdu is slightly cheaper. My friends there paid $280/month for studios I would expect to cost $350 in Guangzhou. But the gap narrows when you factor in Guangzhou's better metro system (no need for taxis) and cheaper flights if you plan to travel around Asia.
        </p>
        <p className="text-warm-gray leading-relaxed">
          Both cities are dramatically cheaper than Shanghai or Beijing. If budget is your main concern, either city works. Foshan — Guangzhou's neighbor — is even cheaper if you are willing to commute.
        </p>
      </section>

      <section id="language" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Language Environment</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Here is where it gets interesting. Guangzhou locals speak Cantonese at home, but Mandarin dominates in public spaces, schools, and businesses. You will hear Cantonese on the street, but shopkeepers, metro announcements, and teachers all use Mandarin.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          Chengdu is the opposite. Everyone speaks Sichuanhua — a dialect that sounds like Mandarin with the tones scrambled. Locals insist it is "basically Mandarin," but as a beginner I found it genuinely confusing. The good news: everyone also speaks standard Mandarin when talking to outsiders.
        </p>
        <PullQuote
          quote="In Guangzhou, I practiced Mandarin because I had to. In Chengdu, I practiced Mandarin because people switched to it for me. Both work, but the psychology is different."
        />
      </section>

      <section id="life" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Daily Life</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Guangzhou feels like a city that never stops building. New towers, new metros, new shopping malls. The energy is high, the metro is packed, and people walk fast. If you thrive on stimulation, Guangzhou feeds you.
        </p>
        <p className="text-warm-gray leading-relaxed">
          Chengdu moves slower. Tea houses open at 10 AM and fill by noon. Parks have mahjong tables, not jogging paths. People actually nap after lunch. If you burn out easily or need quiet time to study, Chengdu protects your sanity better.
        </p>
      </section>

      <section id="food" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Food</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Both cities are food heavens, but in different ways. Guangzhou is the home of dim sum — delicate, varied, and affordable. You can eat something new every day for a month. Chengdu is the capital of spice — hotpot, mapo tofu, dan dan noodles. Your tolerance will improve dramatically.
        </p>
        <p className="text-warm-gray leading-relaxed">
          Canton food is milder, which is easier on foreign stomachs. Sichuan food is an adventure. I love both, but if you have a sensitive stomach, Guangzhou is the gentler introduction.
        </p>
      </section>

      <section id="verdict" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">The Verdict</h2>
        <div className="space-y-4">
          <div className="rounded-lg bg-cream border border-stone p-5">
            <p className="font-medium text-charcoal mb-2">Choose Guangzhou if:</p>
            <ul className="text-sm text-warm-gray list-disc pl-5 space-y-1">
              <li>You want access to Hong Kong and international travel</li>
              <li>You prefer milder food and a business-oriented atmosphere</li>
              <li>You need the best metro system in China</li>
              <li>You want Cantonese culture as a side bonus</li>
            </ul>
          </div>
          <div className="rounded-lg bg-cream border border-stone p-5">
            <p className="font-medium text-charcoal mb-2">Choose Chengdu if:</p>
            <ul className="text-sm text-warm-gray list-disc pl-5 space-y-1">
              <li>You want a slower, more social pace of life</li>
              <li>You love spicy food and tea house culture</li>
              <li>You want easy access to western China (Tibet, Yunnan)</li>
              <li>You need a city that feels human-sized despite having 21 million people</li>
            </ul>
          </div>
        </div>
      </section>

      <CTABox
        headline="Still deciding?"
        description="Tell us your priorities — budget, pace, climate, food — and we will match you with the right city."
        buttonText="Get Matched"
        href="/get-matched/"
      />

      <CityComparisonStrip
        cities={[
          { name: "Guangzhou", tagline: "Affordable, Authentic, Underrated", cost: "$", href: "/cities/guangzhou/" },
          { name: "Chengdu", tagline: "Laid-Back, Great Food, Growing", cost: "$", href: "/cities/chengdu/" },
          { name: "Shanghai", tagline: "International, Expensive, Fast", cost: "$$$", href: "/cities/shanghai/" },
        ]}
      />
    </ContentPage>
    </>
  );
}
