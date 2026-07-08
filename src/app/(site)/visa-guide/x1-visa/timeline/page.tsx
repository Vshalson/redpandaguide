import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x1-visa/timeline/" },
  
  title: "X1 Visa Timeline",
  description: "Realistic timeline from school application to receiving your X1 visa in hand. How long each step takes and when to start the process for fall enrollment.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x1-visa/timeline.png", width: 1200, height: 630 }],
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
        headline: "X1 Visa Timeline",
        description: "Realistic timeline from school application to X1 visa in hand. How long each step takes and when to start.",
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/x1-visa/timeline/`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
          { "@type": "ListItem", position: 3, name: "X1 Visa", item: `${site.url}/visa-guide/x1-visa/` },
          { "@type": "ListItem", position: 4, name: "Timeline" },
        ],
      }} />
    <ContentPage
      headline="X1 Visa Timeline"
      subheadline="How long each step takes and when to start."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X1 Visa", href: "/visa-guide/x1-visa/" }, { label: "Timeline" }]}
      tocItems={[
        { label: "Full Timeline", href: "#timeline" },
        { label: "Semester Intakes", href: "#intakes" },
        { label: "After Arrival", href: "#arrival" },
      ]}
    >
      <section id="timeline" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Full Timeline</h2>
        <p className="text-warm-gray leading-relaxed mb-6">
          The X1 process is longer and more complex than X2. Plan for 3–6 months from university application to residence permit.
        </p>
        <Timeline
          items={[
            { label: "Research and apply to university", description: "3–6 months before intake" },
            { label: "University reviews application", description: "2–4 weeks" },
            { label: "Receive admission letter", description: "1–2 weeks after acceptance" },
            { label: "University applies for JW form", description: "4–8 weeks" },
            { label: "Receive JW form", description: "Courier: 3–7 days" },
            { label: "Book visa appointment", description: "Same day" },
            { label: "Attend appointment", description: "30 minutes" },
            { label: "Collect X1 visa", description: "4 working days" },
            { label: "Fly to China", description: "Before visa expiry" },
            { label: "Physical examination", description: "3–5 days" },
            { label: "Submit residence permit application", description: "1 day" },
            { label: "Collect residence permit", description: "5–10 days" },
          ]}
        />
      </section>

      <section id="intakes" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Semester Intakes</h2>
        <DataTable
          headers={["Intake", "Apply by", "JW form by", "Visa appointment by"]}
          rows={[
            ["September (Fall)", "January–March", "May–June", "July–August"],
            ["February/March (Spring)", "August–October", "November–December", "December–January"],
          ]}
        />
        <p className="text-warm-gray leading-relaxed mt-4">
          Most degree programs only have a September intake. Language programs are more flexible and may accept students in September, February, or even June.
        </p>
      </section>

      <section id="arrival" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">After Arrival: The First 30 Days</h2>
        <Timeline
          items={[
            { label: "Police registration", description: "Within 24 hours" },
            { label: "Physical examination", description: "Days 3–7" },
            { label: "Submit residence permit", description: "Days 7–14" },
            { label: "Collect residence permit", description: "Days 14–25" },
          ]}
        />
        <div className="rounded-lg bg-terra/5 border border-terra/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Do not cut it close</p>
          <p className="text-sm text-warm-gray">
            If your 30-day visa expires while your residence permit is processing, you are in legal limbo. Start the health check in your first week. If delays happen, go to the PSB before day 25 with your paperwork to request an extension.
          </p>
        </div>
      </section>

      <CTABox
        headline="Need a personalized timeline?"
        description="Tell us your program start date and nationality. We will build a week-by-week plan."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
  </> );
}
