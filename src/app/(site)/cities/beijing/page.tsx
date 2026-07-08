import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/cities/beijing/" },
  
  title: "Beijing City Guide",
  description: "Historic capital with political energy and harsh winters. Honest guide to cost of living, lifestyle, and language schools for Mandarin students in Beijing.",
  openGraph: {
    images: [{ url: "/og/cities/beijing.png", width: 1200, height: 630 }],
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
          headline: "Beijing City Guide",
          description:
            "Historic, political, harsh winters. Honest guide to cost, lifestyle, and language schools for students in Beijing.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/cities/beijing/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Cities", item: `${site.url}/cities/` },
            { "@type": "ListItem", position: 3, name: "Beijing" },
          ],
        }}
      />
      <ContentPage
      headline="Beijing"
      subheadline="Historic, Political, Harsh Winters"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cities", href: "/cities/" }, { label: "Beijing" }]}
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
          Beijing is China's political and cultural heart. The hutongs — narrow alleyways lined with courtyard homes — are disappearing but still hold pockets of old Beijing life. The Forbidden City, Temple of Heaven, and Great Wall are not tourist traps; they are part of daily consciousness here.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          For Mandarin learners, Beijing is theoretically ideal. This is where standard Mandarin (Putonghua) originates. Locals speak the "purest" Mandarin in China. But Beijingers also have a distinct accent and use local slang that can confuse beginners.
        </p>
        <p className="text-warm-gray leading-relaxed">
          The city feels heavy — politically, historically, climatically. Winters are brutal: dry, windy, with temperatures dropping to -10°C. Spring brings sandstorms. Summer is hot and humid. Only autumn is genuinely pleasant.
        </p>
      </section>

      <section id="cost" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Cost of Living</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Beijing is expensive, though slightly cheaper than Shanghai. Rent is high in central districts but drops significantly if you live near a university in Haidian.
        </p>
        <DataTable
          caption="Monthly costs in USD, based on 2024–2025 prices."
          headers={["Item", "Budget", "Mid-Range", "Notes"]}
          rows={[
            ["Studio apartment", "$450–650", "$800–1,200", "Dongcheng / Chaoyang = premium"],
            ["1-bed apartment", "$600–900", "$1,000–1,600", "Haidian near universities cheaper"],
            ["Utilities", "$50–80", "$80–120", "Winter heating subsidized but dry"],
            ["Local meal", "$3–6", "$7–12", "Beijing noodles, dumplings, hotpot"],
            ["Western meal", "$10–18", "$18–35", "Sanlitun and Wudaokou options"],
            ["Metro pass", "$35", "$35", "Extensive but crowded"],
            ["Chinese class (1-on-1)", "$20–35/hr", "$35–50/hr", "University students tutor cheaply"],
            ["Gym membership", "$35–60", "$60–100", "University gyms are cheapest"],
          ]}
        />
      </section>

      <section id="schools" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Language Schools</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Beijing's university scene is unmatched for Chinese language study. The concentration of top programs is the highest in China.
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Peking University (Beida)</strong> — China's most prestigious university. The Chinese language program is rigorous and competitive. Semester cost ~$2,500–3,500. Campus is stunning.</li>
          <li><strong>Tsinghua University</strong> — Another top-tier option, slightly more science-focused but with excellent Chinese programs. Similar pricing to Beida.</li>
          <li><strong>Beijing Language and Culture University (BLCU)</strong> — The university specifically designed for teaching Chinese to foreigners. Huge international student body. ~$1,800–2,800/semester.</li>
          <li><strong>Private tutors</strong> — Abundant near Wudaokou and Haidian. University students charge $12–20/hour. Professional tutors $25–40/hour.</li>
        </ul>
      </section>

      <section id="visa" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Visa Processing</h2>
        <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Efficient but strict</p>
          <p className="text-sm text-warm-gray">
            Beijing's visa application center is well-run but enforces rules strictly. Any missing document and you are sent home. Standard processing is 4 working days. The office is in Chaoyang. Book online; walk-ins are not accepted.
          </p>
        </div>
        <p className="text-warm-gray leading-relaxed">
          The PSB for extensions is notoriously bureaucratic. Expect long waits and rigid document checks. Using an agent is common and often worth the fee.
        </p>
      </section>

      <section id="ease" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Ease of Life</h2>
        <StarRating label="English spoken" stars={3} />
        <StarRating label="Public transport" stars={5} />
        <StarRating label="Food variety" stars={4} />
        <StarRating label="Nightlife / social" stars={4} />
        <StarRating label="Air quality" stars={2} />
        <StarRating label="Safety" stars={5} />
        <StarRating label="Internet / VPN reliability" stars={3} />
        <p className="text-xs text-pale-ash mt-3">Ratings are subjective, based on my experience visiting 2024–2025.</p>
      </section>

      <section id="bottom" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Bottom Line</h2>
        <p className="text-warm-gray leading-relaxed">
          Beijing is for the serious student who wants the best Mandarin environment and does not mind harsh winters or political heaviness. The schools are elite, the history is palpable, and the Mandarin is as standard as it gets. But the air quality is poor, the winters are brutal, and the city can feel oppressive. If you are academically driven and culturally curious, Beijing is unmatched. If you want comfort and ease, look south.
        </p>
      </section>

      <CTABox
        headline="Considering Beijing?"
        description="The schools are world-class but the winters are real. Let us help you decide if Beijing fits your goals."
        buttonText="Get Matched"
        href="/get-matched/"
      />

      <CityComparisonStrip
        cities={[
          { name: "Shanghai", tagline: "International, Expensive, Fast", cost: "$$$", href: "/cities/shanghai/" },
          { name: "Chengdu", tagline: "Laid-Back, Great Food, Growing", cost: "$", href: "/cities/chengdu/" },
          { name: "Guangzhou", tagline: "Affordable, Authentic, Underrated", cost: "$", href: "/cities/guangzhou/" },
        ]}
      />
    </ContentPage>
    </>
  );
}
