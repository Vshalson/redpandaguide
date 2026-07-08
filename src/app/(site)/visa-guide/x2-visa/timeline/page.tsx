import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x2-visa/timeline/" },
  
  title: "X2 Visa Timeline",
  description: "Realistic timeline from enrollment to visa approval for short-term study in China. How long each step typically takes and when you should start applying.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x2-visa/timeline.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { Timeline } from "@/components/ui/timeline";
import { DataTable } from "@/components/ui/data-table";
import { CTABox } from "@/components/ui/cta-box";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";

export default function Page() {
  return (<>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "X2 Visa Timeline",
        description: "How long does an X2 visa take? Realistic timeline from enrollment to visa approval for short-term study in China.",
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/x2-visa/timeline/`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
          { "@type": "ListItem", position: 3, name: "X2 Visa", item: `${site.url}/visa-guide/x2-visa/` },
          { "@type": "ListItem", position: 4, name: "Timeline" },
        ],
      }} />
    <ContentPage
      headline="X2 Visa Timeline"
      subheadline="How long each step takes and when to start."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X2 Visa", href: "/visa-guide/x2-visa/" }, { label: "Timeline" }]}
      tocItems={[
        { label: "Full Timeline", href: "#timeline" },
        { label: "Processing Times by Country", href: "#country" },
        { label: "Peak Season Delays", href: "#peak" },
        { label: "When to Start", href: "#start" },
      ]}
    >
      <section id="timeline" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Full Timeline</h2>
        <p className="text-warm-gray leading-relaxed mb-6">
          From deciding to study in China to holding your visa, here is the realistic timeline based on my experience and reports from dozens of other students.
        </p>
        <Timeline
          items={[
            { label: "Research schools", description: "1–2 weeks" },
            { label: "Apply to school", description: "Same day" },
            { label: "School reviews application", description: "3–10 days" },
            { label: "Pay deposit", description: "Same day" },
            { label: "School issues documents", description: "1–4 weeks" },
            { label: "Book visa appointment", description: "Same day" },
            { label: "Attend appointment", description: "30 minutes" },
            { label: "Visa processing", description: "4 working days" },
            { label: "Collect passport", description: "Same day" },
          ]}
        />
        <p className="text-warm-gray leading-relaxed mt-6">
          <strong>Total realistic timeline: 6–10 weeks.</strong> Start at least 2 months before your course begins. 3 months is safer.
        </p>
      </section>

      <section id="country" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Processing Times by Country</h2>
        <DataTable
          headers={["Country", "Standard", "Express", "Notes"]}
          rows={[
            ["United States", "4 working days", "2–3 days", "$140 regardless of speed"],
            ["United Kingdom", "4 working days", "2–3 days", "£151 standard; express extra"],
            ["Australia", "4 working days", "2–3 days", "Generally smooth"],
            ["Canada", "4 working days", "2–3 days", "Toronto center is busiest"],
            ["Germany", "4 working days", "2–3 days", "Berlin and Frankfurt centers"],
            ["India", "4–5 working days", "2–3 days", "Can face extra scrutiny"],
            ["Nigeria", "5–7 working days", "3–4 days", "Higher rejection rate; extra docs often needed"],
            ["South Africa", "4 working days", "2–3 days", "Johannesburg center"],
          ]}
        />
      </section>

      <section id="peak" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Peak Season Delays</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Certain times of year are brutal for visa processing:
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>July–August:</strong> Summer program rush. Appointment slots disappear 3–4 weeks ahead. Processing times can stretch to 5–6 days.</li>
          <li><strong>December–January:</strong> Winter program + holiday backlog. Centers close for Chinese New Year (usually 1–2 weeks in January/February).</li>
          <li><strong>September–October:</strong> Fall semester rush. University students flood the system.</li>
        </ul>
        <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">My advice</p>
          <p className="text-sm text-warm-gray">
            Apply during off-peak months (March–May, October–November) if you have flexibility. Appointment slots are easier to get, and staff are less frazzled.
          </p>
        </div>
      </section>

      <section id="start" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">When to Start</h2>
        <DataTable
          headers={["Course start", "Apply to school by", "Book visa appointment by"]}
          rows={[
            ["January", "October", "November"],
            ["March", "December", "January"],
            ["June", "March", "April"],
            ["September", "June", "July"],
          ]}
        />
      </section>

      <CTABox
        headline="Running tight on time?"
        description="We can help you identify the fastest path based on your country and course start date."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
  </>
  );
}
