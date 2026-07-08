import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x2-visa/requirements/" },
  
  title: "X2 Visa Requirements",
  description: "Eligibility criteria and requirements for the China X2 short-term student visa. Who qualifies, what documents you need, and how to prepare for your application.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x2-visa/requirements.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { DataTable } from "@/components/ui/data-table";
import { CTABox } from "@/components/ui/cta-box";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";

export default function Page() {
  return (<>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "X2 Visa Requirements",
        description: "Eligibility and requirements for the China X2 short-term student visa. Who qualifies and what you need to apply.",
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/x2-visa/requirements/`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
          { "@type": "ListItem", position: 3, name: "X2 Visa", item: `${site.url}/visa-guide/x2-visa/` },
          { "@type": "ListItem", position: 4, name: "Requirements" },
        ],
      }} />
    <ContentPage
      headline="X2 Visa Requirements"
      subheadline="Who qualifies and what you need to apply."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X2 Visa", href: "/visa-guide/x2-visa/" }, { label: "Requirements" }]}
      tocItems={[
        { label: "Who Qualifies", href: "#who" },
        { label: "Document Checklist", href: "#docs" },
        { label: "Financial Requirements", href: "#funds" },
        { label: "Age Limits", href: "#age" },
        { label: "Country-Specific Notes", href: "#country" },
      ]}
    >
      <section id="who" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Who Qualifies</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The X2 visa is designed for anyone enrolling in a short-term academic or language program in China that lasts less than 180 days. This includes:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Private language school students (1-week to 6-month courses)</li>
          <li>University exchange students on semester programs</li>
          <li>Summer program participants</li>
          <li>Research interns (non-degree, short-term)</li>
        </ul>
        <p className="text-warm-gray leading-relaxed mt-4">
          You do <strong>not</strong> qualify if your program is 6 months or longer (apply for X1), if you plan to work (apply for Z), or if you are just traveling (apply for L).
        </p>
      </section>

      <section id="docs" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Document Checklist</h2>
        <DataTable
          headers={["Document", "Required?", "Notes"]}
          rows={[
            ["Valid passport", "Yes", "6+ months validity, blank pages"],
            ["Visa application form (V.2013)", "Yes", "Filled online, printed, signed"],
            ["Passport photo (33x48mm)", "Yes", "White background, recent"],
            ["Admission letter", "Yes", "From your Chinese school"],
            ["JW202 form", "Sometimes", "Universities issue this; private schools may not"],
            ["Proof of funds", "Yes", "Bank statement or sponsor letter"],
            ["Flight itinerary", "Usually", "Round-trip or onward travel proof"],
            ["Cover letter", "Recommended", "Explains your study plans"],
            ["Previous Chinese visas", "If applicable", "Some centers ask for copies"],
          ]}
        />
      </section>

      <section id="funds" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Financial Requirements</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          China wants to know you can support yourself without working illegally. There is no official minimum, but in practice:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Show at least <strong>$3,000–5,000</strong> in your account (or equivalent)</li>
          <li>The funds should have been in your account for at least a month (sudden large deposits look suspicious)</li>
          <li>A sponsor (parent, spouse) can provide their bank statement plus a signed sponsorship letter</li>
          <li>Scholarship award letters count as financial proof</li>
        </ul>
      </section>

      <section id="age" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Age Limits</h2>
        <p className="text-warm-gray leading-relaxed">
          There is no official age limit for the X2 visa, but applicants over 60 may face extra scrutiny. Some schools also have informal age preferences. If you are older, a clear, well-written cover letter explaining your study goals helps enormously.
        </p>
      </section>

      <section id="country" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Country-Specific Notes</h2>
        <div className="space-y-4">
          <div className="rounded-lg bg-cream border border-stone p-4">
            <p className="text-sm font-medium text-charcoal">United States</p>
            <p className="text-sm text-warm-gray mt-1">US citizens pay $140 for a single-entry visa regardless of validity. Multiple-entry is available for the same price in some cases. The Los Angeles and New York centers are busiest — book early.</p>
          </div>
          <div className="rounded-lg bg-cream border border-stone p-4">
            <p className="text-sm font-medium text-charcoal">United Kingdom</p>
            <p className="text-sm text-warm-gray mt-1">UK citizens pay £151 for standard processing. The London center accepts walk-ins but queues are long. Manchester and Edinburgh also have centers.</p>
          </div>
          <div className="rounded-lg bg-cream border border-stone p-4">
            <p className="text-sm font-medium text-charcoal">Australia</p>
            <p className="text-sm text-warm-gray mt-1">Australian citizens pay AUD 109.50. Sydney and Melbourne centers require online appointments. Processing is generally smooth.</p>
          </div>
        </div>
      </section>

      <CTABox
        headline="Not sure you qualify?"
        description="Tell us your nationality, age, and study plans. We will flag any issues before you apply."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
  </>
  );
}
