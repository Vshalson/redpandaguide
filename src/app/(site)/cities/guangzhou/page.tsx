import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/cities/guangzhou/" },
  
  title: "Guangzhou City Guide",
  description: "Affordable, authentic culture, and an underrated study destination. Honest guide to cost, lifestyle, and language schools for Mandarin students in Guangzhou.",
  openGraph: {
    images: [{ url: "/og/cities/guangzhou.png", width: 1200, height: 630 }],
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
          headline: "Guangzhou City Guide",
          description:
            "Affordable, authentic, underrated. Honest guide to cost, lifestyle, and language schools for students in Guangzhou.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/cities/guangzhou/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Cities", item: `${site.url}/cities/` },
            { "@type": "ListItem", position: 3, name: "Guangzhou" },
          ],
        }}
      />
      <ContentPage
      headline="Guangzhou"
      subheadline="Affordable, Authentic, Underrated"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cities", href: "/cities/" }, { label: "Guangzhou" }]}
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
          Guangzhou is the city that surprised me most. I expected a generic mega-city; instead I found a place where old Cantonese aunties sell herbal tea on tree-lined streets minutes from glass skyscrapers. It is chaotic, warm, and unapologetically itself.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          The pace is slower than Shenzhen or Shanghai. People actually stop for lunch. The metro is clean and extensive. You can eat dim sum for under $4, then walk along the Pearl River at sunset.
        </p>
        <p className="text-warm-gray leading-relaxed">
          For language learners, Guangzhou is a double-edged sword: locals speak Cantonese first, but Mandarin is universally understood. You will get less "free practice" than in a northern city, but you also will not starve if your tones are wrong.
        </p>
      </section>

      <section id="cost" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Cost of Living</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Guangzhou is genuinely affordable for a tier-1 city. My one-bedroom apartment near a metro line cost $380/month. A meal at a local restaurant rarely exceeded $5.
        </p>
        <DataTable
          caption="Monthly costs in USD, based on 2024–2025 prices."
          headers={["Item", "Budget", "Mid-Range", "Notes"]}
          rows={[
            ["Studio apartment", "$280–350", "$400–600", "Near metro = +$50–100"],
            ["1-bed apartment", "$350–500", "$550–850", "Older buildings are cheaper"],
            ["Utilities", "$40–60", "$60–90", "AC in summer pushes it up"],
            ["Local meal", "$3–5", "$6–12", "Dim sum, rice bowls, noodles"],
            ["Western meal", "$8–15", "$15–30", "Pizza, burgers, coffee shops"],
            ["Metro pass", "$30", "$30", "Unlimited monthly card"],
            ["Chinese class (1-on-1)", "$15–25/hr", "$25–40/hr", "Private tutors widely available"],
            ["Gym membership", "$25–40", "$40–80", "Local chains; hotel gyms pricier"],
          ]}
        />
      </section>

      <section id="schools" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Language Schools</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Guangzhou has a solid mix of university-affiliated programs and private language centers. Unlike Beijing or Shanghai, competition is lower so schools are hungrier for students — which means better pricing and more personalized attention.
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Sun Yat-sen University (Zhongshan)</strong> — The most prestigious option. Semester programs run ~$1,500–2,500. Campus is beautiful but far from downtown.</li>
          <li><strong>Jinan University</strong> — Strong Chinese-language program for foreigners. More central location. Good student community.</li>
          <li><strong>Private tutors & small schools</strong> — Scattered around Tianhe and Yuexiu districts. Expect $15–30/hour for 1-on-1. Quality varies wildly; always do a trial lesson.</li>
        </ul>
      </section>

      <section id="visa" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Visa Processing</h2>
        <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Good news</p>
          <p className="text-sm text-warm-gray">
            Guangzhou's visa application center is efficient. I got my X2 visa in 4 working days with standard processing. The office is in Tianhe; book online and arrive early. Staff speak basic English. Bring exact cash for fees.
          </p>
        </div>
        <p className="text-warm-gray leading-relaxed">
          If you need to extend or convert your visa, the PSB office in Guangzhou is relatively foreigner-friendly. Expect longer wait times during peak seasons (August–September, January–February).
        </p>
      </section>

      <section id="ease" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Ease of Life</h2>
        <StarRating label="English spoken" stars={2} />
        <StarRating label="Public transport" stars={5} />
        <StarRating label="Food variety" stars={5} />
        <StarRating label="Nightlife / social" stars={3} />
        <StarRating label="Air quality" stars={3} />
        <StarRating label="Safety" stars={4} />
        <StarRating label="Internet / VPN reliability" stars={3} />
        <p className="text-xs text-pale-ash mt-3">Ratings are subjective, based on my experience living there 2024–2025.</p>
      </section>

      <section id="bottom" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Bottom Line</h2>
        <p className="text-warm-gray leading-relaxed">
          Guangzhou is my top recommendation for first-timers who want a real Chinese experience without Shanghai prices or Beijing winters. It is not perfect — the humidity is brutal in summer, and you will hear Cantonese more than Mandarin on the street — but the cost-to-quality ratio is unbeatable. If you want good food, friendly people, and a city that feels alive without crushing your budget, start here.
        </p>
      </section>

      <CTABox
        headline="Not sure Guangzhou is right for you?"
        description="Tell us your budget, goals, and timeline. We'll match you with the best city and school options."
        buttonText="Get Matched"
        href="/get-matched/"
      />

      <CityComparisonStrip
        cities={[
          { name: "Foshan", tagline: "Quiet, Local, Budget-Friendly", cost: "$", href: "/cities/foshan/" },
          { name: "Shenzhen", tagline: "Modern, Tech Hub, Expensive", cost: "$$", href: "/cities/shenzhen/" },
          { name: "Chengdu", tagline: "Laid-Back, Great Food, Growing", cost: "$", href: "/cities/chengdu/" },
        ]}
      />
    </ContentPage>
    </>
  );
}
