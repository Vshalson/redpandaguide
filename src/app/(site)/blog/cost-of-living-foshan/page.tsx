import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/cost-of-living-foshan/" },
  
  title: "The True Cost of Living in Foshan as a Student",
  description: "Every yuan I spent during my first six months as a student in Foshan, broken down by category with monthly averages. Real numbers, no marketing fluff.",
  openGraph: {
    images: [{ url: "/og/blog/cost-of-living-foshan.png", width: 1200, height: 630 }],
  },
};

import { JsonLd } from "@/components/json-ld";
import { ContentPage } from "@/components/sections/content-page";
import { PullQuote } from "@/components/ui/pull-quote";
import { AuthorByline } from "@/components/ui/author-byline";
import { CTABox } from "@/components/ui/cta-box";
import { DataTable } from "@/components/ui/data-table";
import { StatCallout } from "@/components/ui/stat-callout";

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "The True Cost of Living in Foshan as a Student",
          description:
            "Every yuan I spent in my first six months in Foshan, broken down by category. Real numbers, no fluff.",
          author: { "@type": "Person", name: "Ryan Holt" },
          datePublished: "2025-12-05",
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
            { "@type": "ListItem", position: 3, name: "Cost Breakdown" },
          ],
        }}
      />
      <ContentPage
      headline="The True Cost of Living in Foshan as a Student"
      subheadline="Every dollar I spent in 12 months, line by line."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "Cost Breakdown" }]}
      tocItems={[
        { label: "The Big Picture", href: "#big" },
        { label: "Housing", href: "#housing" },
        { label: "Food", href: "#food" },
        { label: "Transport", href: "#transport" },
        { label: "School", href: "#school" },
        { label: "Hidden Costs", href: "#hidden" },
        { label: "Total", href: "#total" },
      ]}
    >
      <AuthorByline name="Ryan Holt" role="Mandarin student in Guangzhou since March 2024" initials="RH" />

      <section id="big" className="mb-12">
        <p className="text-warm-gray leading-relaxed mb-4">
          Before I moved to China, I could not find a realistic breakdown of what daily life actually costs. Bloggers quoted $500/month or $2,000/month with no context. Here is what I actually spent living in Foshan for 12 months, from March 2024 to March 2025.
        </p>
        <StatCallout value="$780" label="Average monthly spend in Foshan" />
      </section>

      <section id="housing" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Housing: $220/month</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          I rented a one-bedroom apartment in Chancheng district, 10 minutes from the metro. It was old — no elevator, occasional water pressure issues — but clean and safe. My landlord was a retired couple who brought me mooncakes during Mid-Autumn Festival.
        </p>
        <DataTable
          headers={["Item", "Monthly Cost"]}
          rows={[
            ["Rent", "$220"],
            ["Electricity", "$25–40"],
            ["Water", "$5"],
            ["Internet", "$15"],
            ["Gas", "$5"],
          ]}
        />
        <p className="text-warm-gray leading-relaxed mt-4">
          Utilities spike in summer because of air conditioning. My August electricity bill was $48. In December it was $18.
        </p>
      </section>

      <section id="food" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Food: $200/month</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          I ate like a local — rice bowls, congee, noodles, dumplings. Western food was a monthly treat, not a habit. Here is what a typical week looked like:
        </p>
        <DataTable
          headers={["Meal", "Location", "Cost"]}
          rows={[
            ["Breakfast (soy milk + youtiao)", "Street stall", "$1"],
            ["Lunch (rice bowl + veg + meat)", "Local restaurant", "$3"],
            ["Dinner (noodles or hotpot)", "Restaurant or home-cooked", "$4"],
            ["Coffee", "Local cafe", "$2"],
            ["Weekly grocery run", "Supermarket", "$15"],
          ]}
        />
        <PullQuote
          quote="I spent less on food in Foshan than I did on groceries in London. And I ate better."
        />
      </section>

      <section id="transport" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Transport: $30/month</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Foshan's metro is limited but cheap. Most of my travel was by e-bike ($300 to buy, zero ongoing cost) or Didi (China's Uber). A typical Didi ride across town cost $3–5.
        </p>
        <p className="text-warm-gray leading-relaxed">
          I also budgeted $15/month for trips to Guangzhou — 45 minutes by metro, useful for visa appointments, better restaurants, and occasional social events.
        </p>
      </section>

      <section id="school" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">School: $350/month</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          This was my biggest expense. I took group classes 4 days a week plus one 1-on-1 tutoring session. The school was small, unglamorous, and excellent.
        </p>
        <DataTable
          headers={["Item", "Monthly Cost"]}
          rows={[
            ["Group classes (16 hours/week)", "$220"],
            ["1-on-1 tutoring (4 hours/week)", "$100"],
            ["Textbooks and materials", "$15"],
            ["HSK exam fee", "$30 (once)"],
          ]}
        />
      </section>

      <section id="hidden" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Hidden Costs</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          These caught me off guard:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li><strong>VPN:</strong> $80/year for a reliable one. Essential for Google, YouTube, and WhatsApp.</li>
          <li><strong>Health check:</strong> $70 for the X1 conversion physical exam.</li>
          <li><strong>Visa extension:</strong> $25 plus a day off work to queue at the PSB.</li>
          <li><strong>Winter clothes:</strong> I underestimated how cold unheated apartments get. Bought a space heater for $40.</li>
          <li><strong>WeChat Pay setup:</strong> Free, but requires a Chinese bank account, which took 3 visits to the bank.</li>
        </ul>
      </section>

      <section id="total" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">The Total</h2>
        <DataTable
          headers={["Category", "Monthly", "Annual"]}
          rows={[
            ["Housing", "$280", "$3,360"],
            ["Food", "$200", "$2,400"],
            ["Transport", "$30", "$360"],
            ["School", "$350", "$4,200"],
            ["Misc / hidden", "$50", "$600"],
            ["Total", "$910", "$10,920"],
          ]}
        />
        <p className="text-warm-gray leading-relaxed mt-4">
          I could have spent less — shared apartments, fewer tutoring sessions, no Guangzhou trips. I also could have spent more — better apartment, more Western food, a gym membership. For me, $910/month was the sweet spot of comfort and frugality.
        </p>
      </section>

      <CTABox
        headline="Planning your China budget?"
        description="Every city is different. Tell us where you are going and we will build a realistic monthly budget for your lifestyle."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
    </>
  );
}
