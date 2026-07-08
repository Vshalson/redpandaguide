import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/cities/zhuhai/" },
  
  title: "Zhuhai City Guide",
  description: "Coastal, relaxed, and near Macau. Honest guide to cost of living, daily lifestyle, and language school options for students studying Mandarin in Zhuhai.",
  openGraph: {
    images: [{ url: "/og/cities/zhuhai.png", width: 1200, height: 630 }],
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
          headline: "Zhuhai City Guide",
          description:
            "Coastal, relaxed, near Macau. Honest guide to cost, lifestyle, and language schools for students in Zhuhai.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/cities/zhuhai/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Cities", item: `${site.url}/cities/` },
            { "@type": "ListItem", position: 3, name: "Zhuhai" },
          ],
        }}
      />
      <ContentPage
      headline="Zhuhai"
      subheadline="Coastal, Relaxed, Near Macau"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cities", href: "/cities/" }, { label: "Zhuhai" }]}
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
          Zhuhai feels like China's best-kept secret. A coastal city of 2.4 million with palm trees, sea breezes, and a pace that actually lets you breathe. It borders Macau and is connected to Hong Kong by the world's longest sea bridge.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          The city is clean, green, and noticeably less crowded than its Pearl River Delta neighbors. The coastline stretches for miles — you can cycle along the waterfront promenade, watch the sunset over Macau's skyline, and eat fresh seafood at beachside restaurants.
        </p>
        <p className="text-warm-gray leading-relaxed">
          For language study, Zhuhai is peaceful but limited. Fewer foreigners means more Mandarin practice, but also fewer international amenities. It is a trade-off that suits introverts and nature lovers perfectly.
        </p>
      </section>

      <section id="cost" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Cost of Living</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Zhuhai sits between Guangzhou and Shenzhen in cost. Rent is reasonable, especially if you avoid the prime waterfront areas. Food is fresh and affordable, with a strong seafood culture.
        </p>
        <DataTable
          caption="Monthly costs in USD, based on 2024–2025 prices."
          headers={["Item", "Budget", "Mid-Range", "Notes"]}
          rows={[
            ["Studio apartment", "$300–400", "$500–700", "Waterfront = +30%"],
            ["1-bed apartment", "$400–550", "$600–900", "Gongbei district most central"],
            ["Utilities", "$40–60", "$60–90", "Mild climate = lower AC costs"],
            ["Local meal", "$3–6", "$7–12", "Excellent seafood at mid-range"],
            ["Western meal", "$8–15", "$15–25", "Limited but improving"],
            ["Metro / bus", "$20–30", "$20–30", "Monthly pass"],
            ["Chinese class (1-on-1)", "$15–25/hr", "$25–40/hr", "Fewer tutors than GZ/SZ"],
            ["Gym membership", "$25–45", "$45–70", "Beach sports popular"],
          ]}
        />
      </section>

      <section id="schools" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Language Schools</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Zhuhai's language school scene is small but growing. Most serious students cross to Macau for courses or study online, but there are local options:
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Beijing Normal University, Zhuhai (BNUZ)</strong> — Offers Chinese language programs. Modern campus, reasonable fees (~$1,200–2,000/semester). Good for students who want a campus environment.</li>
          <li><strong>University of Macau (UM)</strong> — Technically in Macau but connected by a new bridge. Offers high-quality Chinese programs at international prices (~$3,000–5,000/semester).</li>
          <li><strong>Private tutors</strong> — Limited supply. Expect $15–30/hour. Best found through university bulletin boards or local expat groups.</li>
        </ul>
      </section>

      <section id="visa" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Visa Processing</h2>
        <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Convenient location</p>
          <p className="text-sm text-warm-gray">
            Zhuhai does not have its own visa center, but Macau does — and it is a 10-minute walk across the border. The Macau China Visa Application Service Center is less crowded than Guangzhou or Shenzhen. Standard processing is 4 working days.
          </p>
        </div>
        <p className="text-warm-gray leading-relaxed">
          For extensions, the Zhuhai PSB is small but functional. Bring patience and a Chinese speaker. The Macau option is often faster for new applications.
        </p>
      </section>

      <section id="ease" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Ease of Life</h2>
        <StarRating label="English spoken" stars={2} />
        <StarRating label="Public transport" stars={3} />
        <StarRating label="Food variety" stars={4} />
        <StarRating label="Nightlife / social" stars={2} />
        <StarRating label="Air quality" stars={4} />
        <StarRating label="Safety" stars={5} />
        <StarRating label="Internet / VPN reliability" stars={3} />
        <p className="text-xs text-pale-ash mt-3">Ratings are subjective, based on my experience visiting 2024–2025.</p>
      </section>

      <section id="bottom" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Bottom Line</h2>
        <p className="text-warm-gray leading-relaxed">
          Zhuhai is for the student who wants balance: Chinese immersion without the chaos, coastal living without the premium, and Macau/Hong Kong access for weekend escapes. The school options are limited, so self-directed learners or those combining online study with local practice will do best here. If you value clean air and quiet evenings, Zhuhai is a hidden gem.
        </p>
      </section>

      <CTABox
        headline="Want the coastal option?"
        description="Zhuhai is not for everyone. Let us help you figure out if it matches your study style and budget."
        buttonText="Get Matched"
        href="/get-matched/"
      />

      <CityComparisonStrip
        cities={[
          { name: "Shenzhen", tagline: "Modern, Tech Hub, Expensive", cost: "$$", href: "/cities/shenzhen/" },
          { name: "Guangzhou", tagline: "Affordable, Authentic, Underrated", cost: "$", href: "/cities/guangzhou/" },
          { name: "Kunming", tagline: "Spring Weather, Diverse, Quiet", cost: "$", href: "/cities/kunming/" },
        ]}
      />
    </ContentPage>
    </>
  );
}
