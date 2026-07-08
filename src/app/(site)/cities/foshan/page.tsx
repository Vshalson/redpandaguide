import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/cities/foshan/" },
  
  title: "Foshan City Guide",
  description: "Quiet atmosphere, local Cantonese culture, and budget-friendly living. Honest guide to cost, lifestyle, and language schools for Mandarin students in Foshan.",
  openGraph: {
    images: [{ url: "/og/cities/foshan.png", width: 1200, height: 630 }],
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
          headline: "Foshan City Guide",
          description:
            "Quiet, local, budget-friendly. Honest guide to cost, lifestyle, and language schools for students in Foshan.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/cities/foshan/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Cities", item: `${site.url}/cities/` },
            { "@type": "ListItem", position: 3, name: "Foshan" },
          ],
        }}
      />
      <ContentPage
      headline="Foshan"
      subheadline="Quiet, Local, Budget-Friendly"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cities", href: "/cities/" }, { label: "Foshan" }]}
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
          Foshan is where I actually lived and studied. It is Guangzhou's quieter neighbor — 20 minutes by metro but a world apart in pace. This is a manufacturing city that never tried to be international, and that is exactly why I liked it.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          Days here are slow. Morning tai chi in the park, elderly men playing chess under banyan trees, and a level of local authenticity that disappears in bigger cities. You will get stared at — not maliciously, just curiously. You might be the only foreigner in your neighborhood.
        </p>
        <p className="text-warm-gray leading-relaxed">
          The trade-off is real: fewer English speakers, less nightlife, and almost zero international food. But if you want total immersion on a tight budget, Foshan delivers.
        </p>
      </section>

      <section id="cost" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Cost of Living</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          This is where Foshan shines. My rent was $220/month for a clean one-bedroom. A meal at a local restaurant cost $3–4. I lived comfortably on under $800/month total.
        </p>
        <DataTable
          caption="Monthly costs in USD, based on 2024–2025 prices."
          headers={["Item", "Budget", "Mid-Range", "Notes"]}
          rows={[
            ["Studio apartment", "$180–250", "$300–450", "Older buildings, no elevator"],
            ["1-bed apartment", "$220–350", "$400–550", "Newer complexes near metro"],
            ["Utilities", "$30–50", "$50–70", "Very cheap in winter"],
            ["Local meal", "$2–4", "$5–8", "Cantonese rice bowls, congee"],
            ["Western meal", "$6–10", "$12–20", "Very limited options"],
            ["Metro to Guangzhou", "$2–3", "$2–3", "Per ride; monthly pass available"],
            ["Chinese class (1-on-1)", "$12–20/hr", "$20–30/hr", "Fewer tutors than GZ"],
            ["Gym membership", "$15–30", "$30–50", "Local gyms; basic equipment"],
          ]}
        />
      </section>

      <section id="schools" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Language Schools</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Foshan is not a language-school hub. Most serious students commute to Guangzhou or study online. That said, there are options:
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Foshan University</strong> — Offers Chinese language courses for foreigners. Small program, very affordable (~$800/semester), but limited class schedules.</li>
          <li><strong>Private tutors</strong> — Found through local WeChat groups or word of mouth. Rates are 30–40% lower than Guangzhou. Quality varies massively.</li>
          <li><strong>Guangzhou commute</strong> — Many students live in Foshan and take classes in Guangzhou. The metro connection makes this viable.</li>
        </ul>
      </section>

      <section id="visa" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Visa Processing</h2>
        <div className="rounded-lg bg-terra/5 border border-terra/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Heads up</p>
          <p className="text-sm text-warm-gray">
            There is no visa application center in Foshan. You will need to travel to Guangzhou for submission and collection. Budget a half-day each trip. The Guangzhou center is in Tianhe district — about 45 minutes by metro from central Foshan.
          </p>
        </div>
        <p className="text-warm-gray leading-relaxed">
          For visa extensions, the Foshan PSB office handles residence permit matters but can be slow. Staff rarely speak English. Bring a Chinese-speaking friend or use a translation app.
        </p>
      </section>

      <section id="ease" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Ease of Life</h2>
        <StarRating label="English spoken" stars={1} />
        <StarRating label="Public transport" stars={3} />
        <StarRating label="Food variety" stars={3} />
        <StarRating label="Nightlife / social" stars={1} />
        <StarRating label="Air quality" stars={3} />
        <StarRating label="Safety" stars={4} />
        <StarRating label="Internet / VPN reliability" stars={3} />
        <p className="text-xs text-pale-ash mt-3">Ratings are subjective, based on my experience living there 2024–2025.</p>
      </section>

      <section id="bottom" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Bottom Line</h2>
        <p className="text-warm-gray leading-relaxed">
          Foshan is for the committed student who wants zero English crutch and does not mind quiet evenings. It is dirt cheap, genuinely local, and an hour from Guangzhou when you need a city fix. If you are social, nightlife-oriented, or need structured school programs, look elsewhere. If you want immersion on a shoestring, Foshan is hard to beat.
        </p>
      </section>

      <CTABox
        headline="Thinking about Foshan?"
        description="It is not for everyone. Tell us your priorities and we will tell you if Foshan fits or if another city makes more sense."
        buttonText="Get Matched"
        href="/get-matched/"
      />

      <CityComparisonStrip
        cities={[
          { name: "Guangzhou", tagline: "Affordable, Authentic, Underrated", cost: "$", href: "/cities/guangzhou/" },
          { name: "Shenzhen", tagline: "Modern, Tech Hub, Expensive", cost: "$$", href: "/cities/shenzhen/" },
          { name: "Zhuhai", tagline: "Coastal, Relaxed, Near Macau", cost: "$$", href: "/cities/zhuhai/" },
        ]}
      />
    </ContentPage>
    </>
  );
}
