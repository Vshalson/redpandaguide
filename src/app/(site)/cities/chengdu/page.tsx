import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/cities/chengdu/" },
  
  title: "Chengdu City Guide",
  description: "Laid-back lifestyle, excellent food scene, and a growing international community. Honest guide to cost, lifestyle, and language schools in Chengdu for students.",
  openGraph: {
    images: [{ url: "/og/cities/chengdu.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { DataTable } from "@/components/ui/data-table";
import { CityComparisonStrip } from "@/components/ui/city-comparison-strip";
import { CTABox } from "@/components/ui/cta-box";
import { StarRating } from "@/components/ui/star-rating";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Chengdu City Guide",
          description:
            "Laid-back, great food, growing. Honest guide to cost, lifestyle, and language schools for students in Chengdu.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/cities/chengdu/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Cities", item: `${site.url}/cities/` },
            { "@type": "ListItem", position: 3, name: "Chengdu" },
          ],
        }}
      />
      <ContentPage
      headline="Chengdu"
      subheadline="Laid-Back, Great Food, Growing"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cities", href: "/cities/" }, { label: "Chengdu" }]}
      tocItems={[
        { label: "Vibe", href: "#vibe" },
        { label: "Cost of Living", href: "#cost" },
        { label: "Language Schools", href: "#schools" },
        { label: "Visa Processing", href: "#visa" },
        { label: "Ease of Life", href: "#ease" },
        { label: "Bottom Line", href: "#bottom" },
      ]}
    >
      <section id="vibe" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Vibe</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Chengdu is famous for three things: pandas, spicy food, and a pace of life that rejects China's hustle culture. Here, people take afternoon tea, play mahjong in parks, and genuinely believe that relaxing is a virtue.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          The city is massive — 21 million people — but feels intimate in its neighborhoods. Narrow alleyways ("longtangs") hide teahouses and hotpot restaurants. The Jinjiang River cuts through the center, lined with willow trees and jogging paths.
        </p>
        <p className="text-warm-gray leading-relaxed">
          For Mandarin learners, Chengdu is excellent. The local dialect (Sichuanhua) is distinct, but everyone speaks standard Mandarin. Unlike coastal cities where English is common, you will need Chinese for daily life — which accelerates learning dramatically.
        </p>
      </section>

      <section id="cost" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Cost of Living</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Chengdu is cheap for a city of its size. Rent is roughly 40% lower than Guangzhou. Eating out is a national pastime, and even good restaurants are affordable.
        </p>
        <DataTable
          caption="Monthly costs in USD, based on 2024–2025 prices."
          headers={["Item", "Budget", "Mid-Range", "Notes"]}
          rows={[
            ["Studio apartment", "$220–320", "$350–500", "Jinjiang / Chenghua popular"],
            ["1-bed apartment", "$300–450", "$500–750", "New builds have better heating"],
            ["Utilities", "$35–55", "$55–80", "Winter heating adds cost"],
            ["Local meal", "$2–4", "$5–10", "Hotpot, noodles, street snacks"],
            ["Western meal", "$7–12", "$12–22", "Growing scene in Tongzilin"],
            ["Metro pass", "$25", "$25", "Monthly unlimited"],
            ["Chinese class (1-on-1)", "$12–20/hr", "$20–30/hr", "Good tutor supply"],
            ["Gym membership", "$20–35", "$35–60", "Local chains"],
          ]}
        />
      </section>

      <section id="schools" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Language Schools</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Chengdu has a surprisingly robust language education scene, fueled by its growing expat community and universities.
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Sichuan University</strong> — Top-tier Chinese language program for foreigners. Large campus, diverse student body. Semester cost ~$1,400–2,200. Highly recommended.</li>
          <li><strong>University of Electronic Science and Technology (UESTC)</strong> — Smaller program but well-organized. Good for students who want a tech-focused environment.</li>
          <li><strong>Private schools</strong> — Growing rapidly. Group classes $250–500/month. 1-on-1 $15–28/hour. Quality is generally decent due to competition.</li>
        </ul>
      </section>

      <section id="visa" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Visa Processing</h2>
        <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Western China hub</p>
          <p className="text-sm text-warm-gray">
            Chengdu's visa application center serves much of western China. It is busy but efficient. Standard processing takes 4 working days. The office is near Tianfu Square; book online. Staff rarely speak English, so bring a translator or prepare key phrases.
          </p>
        </div>
        <p className="text-warm-gray leading-relaxed">
          The PSB office for extensions is in the south of the city. Be prepared for long queues. Many students use agents for extensions — it costs more but saves hours of waiting.
        </p>
      </section>

      <section id="ease" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Ease of Life</h2>
        <StarRating label="English spoken" stars={2} />
        <StarRating label="Public transport" stars={4} />
        <StarRating label="Food variety" stars={5} />
        <StarRating label="Nightlife / social" stars={4} />
        <StarRating label="Air quality" stars={2} />
        <StarRating label="Safety" stars={4} />
        <StarRating label="Internet / VPN reliability" stars={3} />
        <p className="text-xs text-pale-ash mt-3">Ratings are subjective, based on my experience visiting 2024–2025.</p>
      </section>

      <section id="bottom" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Bottom Line</h2>
        <p className="text-warm-gray leading-relaxed">
          Chengdu offers the best lifestyle-to-cost ratio of any major Chinese city. The food is legendary, the people are warm, and the pace is humane. The downsides: poor winter air quality, grey skies for months, and Sichuan dialect can confuse beginners. But if you want to live well while learning Mandarin, Chengdu is a strong contender.
        </p>
      </section>

      <CTABox
        headline="Chengdu calling?"
        description="Let us match you with schools and help you plan your move to China's most livable city."
        buttonText="Get Matched"
        href="/get-matched/"
      />

      <CityComparisonStrip
        cities={[
          { name: "Kunming", tagline: "Spring Weather, Diverse, Quiet", cost: "$", href: "/cities/kunming/" },
          { name: "Guangzhou", tagline: "Affordable, Authentic, Underrated", cost: "$", href: "/cities/guangzhou/" },
          { name: "Shanghai", tagline: "International, Expensive, Fast", cost: "$$$", href: "/cities/shanghai/" },
        ]}
      />
    </ContentPage>
    </>
  );
}
