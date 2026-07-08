import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/cities/kunming/" },
  
  title: "Kunming City Guide",
  description: "Spring weather, diverse minority culture, and a quiet study environment. Honest guide to cost, lifestyle, and language schools for students in Kunming.",
  openGraph: {
    images: [{ url: "/og/cities/kunming.png", width: 1200, height: 630 }],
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
          headline: "Kunming City Guide",
          description:
            "Spring weather, diverse, quiet. Honest guide to cost, lifestyle, and language schools for students in Kunming.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/cities/kunming/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Cities", item: `${site.url}/cities/` },
            { "@type": "ListItem", position: 3, name: "Kunming" },
          ],
        }}
      />
      <ContentPage
      headline="Kunming"
      subheadline="Spring Weather, Diverse, Quiet"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cities", href: "/cities/" }, { label: "Kunming" }]}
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
          Kunming is China's "City of Eternal Spring." At 1,900 meters above sea level, the weather is mild year-round — no sweltering summers, no bone-chilling winters. This alone makes it worth considering.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          The city is capital of Yunnan province, China's most ethnically diverse region. You will hear minority languages on the street, see traditional dress in markets, and eat foods that do not exist elsewhere in China. It feels culturally distinct from the Han-dominated east coast.
        </p>
        <p className="text-warm-gray leading-relaxed">
          Kunming is slower, smaller, and more relaxed than any tier-1 or tier-2 city. The lake (Dianchi) is massive, the mountains are close, and weekend trips to Dali and Lijiang are easy. This is a city for people who want nature and calm alongside their studies.
        </p>
      </section>

      <section id="cost" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Cost of Living</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Kunming is among the cheapest major cities in China. Rent is roughly half of Guangzhou's. Fresh produce is abundant and inexpensive thanks to Yunnan's agricultural richness.
        </p>
        <DataTable
          caption="Monthly costs in USD, based on 2024–2025 prices."
          headers={["Item", "Budget", "Mid-Range", "Notes"]}
          rows={[
            ["Studio apartment", "$150–220", "$280–400", "Very affordable"],
            ["1-bed apartment", "$200–350", "$350–550", "New builds in Chenggong"],
            ["Utilities", "$25–40", "$40–60", "No heating or AC needed much"],
            ["Local meal", "$2–3", "$4–8", "Rice noodles, mushroom hotpot"],
            ["Western meal", "$5–10", "$10–18", "Limited but growing"],
            ["Bus / metro", "$15–20", "$15–20", "Monthly pass"],
            ["Chinese class (1-on-1)", "$10–18/hr", "$18–28/hr", "Limited supply"],
            ["Gym membership", "$15–25", "$25–45", "Basic local gyms"],
          ]}
        />
      </section>

      <section id="schools" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Language Schools</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Kunming's language school scene is small but has one standout option:
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Yunnan University</strong> — Offers Chinese language programs. Affordable (~$1,000–1,600/semester) and has a beautiful historic campus. The program is smaller than east-coast universities but more personalized.</li>
          <li><strong>Kunming University of Science and Technology</strong> — Also offers Chinese courses for foreigners. Less well-known but decent quality.</li>
          <li><strong>Private tutors</strong> — Scarce compared to bigger cities. Expect $10–20/hour. Best found through university networks.</li>
        </ul>
      </section>

      <section id="visa" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Visa Processing</h2>
        <div className="rounded-lg bg-terra/5 border border-terra/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Limited local options</p>
          <p className="text-sm text-warm-gray">
            Kunming has a visa application center, but it is small and processes fewer applications than coastal cities. Standard timing is 4 working days, but delays happen. Some students prefer to apply in their home country or in a larger Chinese city.
          </p>
        </div>
        <p className="text-warm-gray leading-relaxed">
          The PSB office for extensions is straightforward but slow. Staff do not speak English. Bring exact documents and a patient attitude.
        </p>
      </section>

      <section id="ease" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Ease of Life</h2>
        <StarRating label="English spoken" stars={1} />
        <StarRating label="Public transport" stars={3} />
        <StarRating label="Food variety" stars={4} />
        <StarRating label="Nightlife / social" stars={2} />
        <StarRating label="Air quality" stars={5} />
        <StarRating label="Safety" stars={4} />
        <StarRating label="Internet / VPN reliability" stars={2} />
        <p className="text-xs text-pale-ash mt-3">Ratings are subjective, based on my experience visiting 2024–2025.</p>
      </section>

      <section id="bottom" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Bottom Line</h2>
        <p className="text-warm-gray leading-relaxed">
          Kunming is for the student who prioritizes quality of life over convenience. The weather is perfect, the air is clean, and the cultural diversity is fascinating. But school options are limited, English is almost nonexistent, and internet can be frustratingly slow. If you are self-motivated, budget-conscious, and want a peaceful study environment, Kunming is a unique choice.
        </p>
      </section>

      <CTABox
        headline="Curious about Kunming?"
        description="It is a different China. Let us talk through whether the spring weather and slow pace match your study goals."
        buttonText="Get Matched"
        href="/get-matched/"
      />

      <CityComparisonStrip
        cities={[
          { name: "Chengdu", tagline: "Laid-Back, Great Food, Growing", cost: "$", href: "/cities/chengdu/" },
          { name: "Guangzhou", tagline: "Affordable, Authentic, Underrated", cost: "$", href: "/cities/guangzhou/" },
          { name: "Beijing", tagline: "Historic, Political, Harsh Winters", cost: "$$$", href: "/cities/beijing/" },
        ]}
      />
    </ContentPage>
    </>
  );
}
