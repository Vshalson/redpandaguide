import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/cities/shenzhen/" },
  
  title: "Shenzhen City Guide",
  description: "Modern tech hub with high costs and fast pace. Honest guide to cost of living, daily lifestyle, and language school options for language students in Shenzhen.",
  openGraph: {
    images: [{ url: "/og/cities/shenzhen.png", width: 1200, height: 630 }],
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
          headline: "Shenzhen City Guide",
          description:
            "Modern, tech hub, expensive. Honest guide to cost, lifestyle, and language schools for students in Shenzhen.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/cities/shenzhen/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Cities", item: `${site.url}/cities/` },
            { "@type": "ListItem", position: 3, name: "Shenzhen" },
          ],
        }}
      />
    <ContentPage
      headline="Shenzhen"
      subheadline="Modern, Tech Hub, Expensive"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cities", href: "/cities/" }, { label: "Shenzhen" }]}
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
          Shenzhen did not exist 40 years ago, and it shows — in a good way. This is China's Silicon Valley: young, fast, and relentlessly forward-looking. The average age is 32. Everyone is from somewhere else, which creates a uniquely open social atmosphere.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          For language learners, Shenzhen is a mixed bag. You will hear Mandarin, Cantonese, English, and every Chinese dialect in between. The city is cosmopolitan enough that many locals speak decent English, which can slow your immersion. But if you want a modern, convenient base with easy Hong Kong access, this is it.
        </p>
        <p className="text-warm-gray leading-relaxed">
          The pace is fast. People work late, socialize late, and the metro is packed until midnight. If you thrive on energy and do not mind spending more, Shenzhen is electric.
        </p>
      </section>

      <section id="cost" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Cost of Living</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Shenzhen is expensive by Chinese standards — roughly 30–50% more than Guangzhou for rent, and eating out adds up fast. But salaries are higher too, if you plan to work part-time.
        </p>
        <DataTable
          caption="Monthly costs in USD, based on 2024–2025 prices."
          headers={["Item", "Budget", "Mid-Range", "Notes"]}
          rows={[
            ["Studio apartment", "$450–600", "$700–1,000", "Nanshan / Futian = premium"],
            ["1-bed apartment", "$600–900", "$900–1,400", "Older districts cheaper"],
            ["Utilities", "$60–90", "$90–130", "High AC usage in summer"],
            ["Local meal", "$4–7", "$8–15", "More expensive than Guangzhou"],
            ["Western meal", "$12–20", "$20–40", "Plenty of options"],
            ["Metro pass", "$40", "$40", "Unlimited monthly card"],
            ["Chinese class (1-on-1)", "$20–35/hr", "$35–50/hr", "Premium for bilingual tutors"],
            ["Gym membership", "$40–70", "$70–120", "High-end options everywhere"],
          ]}
        />
      </section>

      <section id="schools" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Language Schools</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Shenzhen has fewer university Chinese programs than Guangzhou, but private language centers are everywhere. The quality is generally high because competition is fierce.
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Shenzhen University</strong> — Chinese language programs for foreigners. Campus is modern but located in Nanshan, far from the city center. Semester cost ~$1,800–2,800.</li>
          <li><strong>Private language centers</strong> — Dozens in Futian and Nanshan. Group classes $300–600/month. 1-on-1 ranges $25–50/hour. Many offer trial lessons.</li>
          <li><strong>Language exchange meetups</strong> — Extremely active scene. Cafes in Coco Park and Sea World host weekly events. Great supplement to formal study.</li>
        </ul>
      </section>

      <section id="visa" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Visa Processing</h2>
        <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Efficient but busy</p>
          <p className="text-sm text-warm-gray">
            The Shenzhen visa application center is modern and well-organized, but expect queues. Standard processing is 4 working days. Express (2–3 days) costs extra. Book appointments online well in advance.
          </p>
        </div>
        <p className="text-warm-gray leading-relaxed">
          One advantage: Shenzhen's proximity to Hong Kong means you can do visa runs easily if needed. The Futian and Luohu border crossings are fast and efficient.
        </p>
      </section>

      <section id="ease" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Ease of Life</h2>
        <StarRating label="English spoken" stars={4} />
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
          Shenzhen is for the student who wants modern China, not traditional China. It is expensive, fast, and slightly less immersive because of the English prevalence. But the convenience, social scene, and Hong Kong access are unbeatable. If budget is not your main constraint and you want a city that feels like the future, Shenzhen is worth the premium.
        </p>
      </section>

      <CTABox
        headline="Shenzhen sound like your city?"
        description="We can help you find schools, estimate total costs, and plan your visa timeline."
        buttonText="Get Matched"
        href="/get-matched/"
      />

      <CityComparisonStrip
        cities={[
          { name: "Guangzhou", tagline: "Affordable, Authentic, Underrated", cost: "$", href: "/cities/guangzhou/" },
          { name: "Beijing", tagline: "Historic, Political, Harsh Winters", cost: "$$$", href: "/cities/beijing/" },
          { name: "Zhuhai", tagline: "Coastal, Relaxed, Near Macau", cost: "$$", href: "/cities/zhuhai/" },
        ]}
      />
    </ContentPage>
    </>
  );
}
