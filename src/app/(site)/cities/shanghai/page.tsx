import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/cities/shanghai/" },
  
  title: "Shanghai City Guide",
  description: "International, expensive, and fast-paced. Honest guide to cost, lifestyle, and language schools for students considering studying Mandarin in Shanghai.",
  openGraph: {
    images: [{ url: "/og/cities/shanghai.png", width: 1200, height: 630 }],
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
  return (<>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Shanghai City Guide",
          description:
            "International, expensive, fast. Honest guide to cost, lifestyle, and language schools for students in Shanghai.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/cities/shanghai/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Cities", item: `${site.url}/cities/` },
            { "@type": "ListItem", position: 3, name: "Shanghai" },
          ],
        }}
      />
      <ContentPage
      headline="Shanghai"
      subheadline="International, Expensive, Fast"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cities", href: "/cities/" }, { label: "Shanghai" }]}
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
          Shanghai is China's most international city. The Bund's colonial architecture faces Pudong's sci-fi skyline across the Huangpu River. You can eat at a Michelin-starred restaurant at noon and street dumplings at midnight. It is dazzling, overwhelming, and never boring.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          For language learners, Shanghai is a paradox. The best schools in China are here. The expat community is huge. You can survive entirely in English if you want to — which is exactly the problem. Many students find their Mandarin progress slower here because it is too easy to fall back on English.
        </p>
        <p className="text-warm-gray leading-relaxed">
          The pace is relentless. People walk faster, talk faster, and work longer. If you thrive on energy and ambition, Shanghai will push you. If you want a gentle introduction to China, this is not it.
        </p>
      </section>

      <section id="cost" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Cost of Living</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Shanghai is China's most expensive city. Rent in central districts can rival London or New York. But you can live more cheaply if you accept a longer commute and local restaurants.
        </p>
        <DataTable
          caption="Monthly costs in USD, based on 2024–2025 prices."
          headers={["Item", "Budget", "Mid-Range", "Notes"]}
          rows={[
            ["Studio apartment", "$500–700", "$900–1,400", "Jing'an / French Concession = premium"],
            ["1-bed apartment", "$700–1,000", "$1,200–2,000", "Puxi vs Pudong price gap"],
            ["Utilities", "$60–100", "$100–150", "Winter heating + summer AC"],
            ["Local meal", "$4–7", "$8–15", "Still cheap if you eat local"],
            ["Western meal", "$15–25", "$25–50", "Everything available"],
            ["Metro pass", "$40", "$40", "Extensive network"],
            ["Chinese class (1-on-1)", "$25–40/hr", "$40–60/hr", "Top tutors command premium"],
            ["Gym membership", "$50–80", "$80–150", "International chains"],
          ]}
        />
      </section>

      <section id="schools" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Language Schools</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Shanghai has the widest range of Chinese programs in China, from elite universities to boutique private schools.
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Fudan University</strong> — Arguably the best Chinese language program in China. Extremely competitive, rigorous, and prestigious. Semester cost ~$2,500–3,500.</li>
          <li><strong>Shanghai Jiao Tong University</strong> — Excellent program with strong business Chinese focus. Good for students with professional goals.</li>
          <li><strong>East China Normal University (ECNU)</strong> — Popular with international students. Well-organized, good support services. ~$2,000–3,000/semester.</li>
          <li><strong>Private language schools</strong> — Abundant. Group classes $400–800/month. 1-on-1 $30–60/hour. Quality varies enormously — do trial lessons.</li>
        </ul>
      </section>

      <section id="visa" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Visa Processing</h2>
        <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Professional but crowded</p>
          <p className="text-sm text-warm-gray">
            Shanghai's visa center is the busiest in China. Book appointments weeks in advance during peak seasons (July–August, December–January). Standard processing is 4 working days. The center is in Hongkou district; arrive early.
          </p>
        </div>
        <p className="text-warm-gray leading-relaxed">
          PSB offices for extensions are numerous but always packed. Many students use visa agents to handle paperwork. It costs $50–100 but saves hours of queuing.
        </p>
      </section>

      <section id="ease" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Ease of Life</h2>
        <StarRating label="English spoken" stars={5} />
        <StarRating label="Public transport" stars={5} />
        <StarRating label="Food variety" stars={5} />
        <StarRating label="Nightlife / social" stars={5} />
        <StarRating label="Air quality" stars={3} />
        <StarRating label="Safety" stars={5} />
        <StarRating label="Internet / VPN reliability" stars={4} />
        <p className="text-xs text-pale-ash mt-3">Ratings are subjective, based on my experience visiting 2024–2025.</p>
      </section>

      <section id="bottom" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Bottom Line</h2>
        <p className="text-warm-gray leading-relaxed">
          Shanghai is for the student who wants the best resources and does not mind paying for them. The schools are world-class, the social scene is unmatched, and the convenience is total. But the cost is real, the pace is exhausting, and the English bubble can slow your progress. If you have the budget and the discipline to stay in Chinese, Shanghai offers everything. If you are budget-conscious or want a gentler start, look elsewhere.
        </p>
      </section>

      <CTABox
        headline="Ready for Shanghai?"
        description="We can help you compare programs, estimate real costs, and plan your visa."
        buttonText="Get Matched"
        href="/get-matched/"
      />

      <CityComparisonStrip
        cities={[
          { name: "Beijing", tagline: "Historic, Political, Harsh Winters", cost: "$$$", href: "/cities/beijing/" },
          { name: "Shenzhen", tagline: "Modern, Tech Hub, Expensive", cost: "$$", href: "/cities/shenzhen/" },
          { name: "Chengdu", tagline: "Laid-Back, Great Food, Growing", cost: "$", href: "/cities/chengdu/" },
        ]}
      />
    </ContentPage>
    </>
  );
}
