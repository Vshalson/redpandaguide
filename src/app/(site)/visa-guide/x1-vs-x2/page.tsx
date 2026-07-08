import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x1-vs-x2/" },
  
  title: "X1 vs X2 Visa — Which One Do You Need?",
  description: "Compare China's X1 and X2 student visas side by side: duration, requirements, documents needed, and how to choose the right visa for your study plans.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x1-vs-x2.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { DataTable } from "@/components/ui/data-table";
import { CTABox } from "@/components/ui/cta-box";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "X1 vs X2 Visa — Which One Do You Need?",
          description: "Compare China's X1 and X2 student visas side by side: duration, requirements, documents, and how to choose.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/visa-guide/x1-vs-x2/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
            { "@type": "ListItem", position: 3, name: "X1 vs X2" },
          ],
        }}
      />
    <ContentPage
      headline="X1 vs X2 Visa"
      subheadline="Which Chinese student visa do you actually need?"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X1 vs X2" }]}
      tocItems={[
        { label: "Quick Comparison", href: "#compare" },
        { label: "X2 Visa", href: "#x2" },
        { label: "X1 Visa", href: "#x1" },
        { label: "Decision Guide", href: "#decision" },
      ]}
    >
      <section id="compare" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Quick Comparison</h2>
        <DataTable
          headers={["Feature", "X2 Visa", "X1 Visa"]}
          rows={[
            ["Program length", "Under 6 months", "6 months or longer"],
            ["Entry type", "Single or double", "Single entry (initially)"],
            ["Residence permit", "Not required", "Required within 30 days"],
            ["Physical exam", "Usually not required", "Required"],
            ["Work allowed", "No", "No (campus work sometimes)"],
            ["Extension possible", "Sometimes", "Yes, via residence permit"],
            ["Processing time", "4 working days", "4 working days"],
            ["Fee", "$140 (US citizens)", "$140 (US citizens)"],
          ]}
        />
      </section>

      <section id="x2" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">X2 Visa: Short-Term Study</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The X2 is simpler, cheaper in total cost, and faster to obtain. You get your visa, fly to China, study, and leave. No residence permit, no health check in most cases, no bureaucracy after arrival.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          Best for: language school students, summer programs, semester exchanges, anyone studying less than 6 months.
        </p>
        <Link href="/visa-guide/x2-visa/" className="inline-flex items-center gap-2 text-sm font-medium text-teal hover:text-deep-ink transition-colors">
          Full X2 Guide →
        </Link>
      </section>

      <section id="x1" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">X1 Visa: Long-Term Study</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The X1 is for degree students and long-term language learners. It requires more paperwork upfront and a post-arrival conversion to a residence permit. But once you have the residence permit, you can travel in and out of China freely.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          Best for: university degree students, 6+ month language programs, research scholars.
        </p>
        <Link href="/visa-guide/x1-visa/" className="inline-flex items-center gap-2 text-sm font-medium text-teal hover:text-deep-ink transition-colors">
          Full X1 Guide →
        </Link>
      </section>

      <section id="decision" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Decision Guide</h2>
        <div className="space-y-4">
          <div className="rounded-lg bg-cream border border-stone p-5">
            <p className="font-medium text-charcoal mb-2">Choose X2 if:</p>
            <ul className="text-sm text-warm-gray list-disc pl-5 space-y-1">
              <li>Your program is under 6 months</li>
              <li>You want the simplest process</li>
              <li>You do not plan to travel outside China during your stay</li>
              <li>You are on a tight budget</li>
            </ul>
          </div>
          <div className="rounded-lg bg-cream border border-stone p-5">
            <p className="font-medium text-charcoal mb-2">Choose X1 if:</p>
            <ul className="text-sm text-warm-gray list-disc pl-5 space-y-1">
              <li>Your program is 6+ months</li>
              <li>You want to travel internationally during your studies</li>
              <li>You are enrolling in a degree program</li>
              <li>You want the flexibility to extend your stay</li>
            </ul>
          </div>
        </div>
      </section>

      <CTABox
        headline="Still unsure which visa?"
        description="Tell us your program length and goals. We will point you to the right visa and walk you through the process."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
    </>
  );
}
