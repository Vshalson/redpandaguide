import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x1-visa/requirements/" },
  
  title: "X1 Visa Requirements",
  description: "Eligibility criteria, age limits, financial proof requirements, and admission letter guidelines for the China X1 long-term student visa application process.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x1-visa/requirements.png", width: 1200, height: 630 }],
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
        headline: "X1 Visa Requirements",
        description: "Eligibility, age limits, financial proof, and admission letter requirements for the China X1 long-term student visa.",
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/x1-visa/requirements/`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
          { "@type": "ListItem", position: 3, name: "X1 Visa", item: `${site.url}/visa-guide/x1-visa/` },
          { "@type": "ListItem", position: 4, name: "Requirements" },
        ],
      }} />
    <ContentPage
      headline="X1 Visa Requirements"
      subheadline="Who qualifies and what you need to apply."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X1 Visa", href: "/visa-guide/x1-visa/" }, { label: "Requirements" }]}
      tocItems={[
        { label: "Who Qualifies", href: "#who" },
        { label: "Document Checklist", href: "#docs" },
        { label: "Financial Requirements", href: "#funds" },
        { label: "Physical Exam", href: "#exam" },
        { label: "Age and Background", href: "#age" },
      ]}
    >
      <section id="who" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Who Qualifies</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The X1 visa is for anyone enrolling in a long-term academic program in China:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>University degree students (bachelor's, master's, PhD)</li>
          <li>Long-term language students (6+ months)</li>
          <li>Research scholars and visiting researchers</li>
          <li>Exchange students on year-long programs</li>
        </ul>
        <p className="text-warm-gray leading-relaxed mt-4">
          You do <strong>not</strong> qualify if your program is under 6 months (apply for X2), if you plan to work (apply for Z), or if you are just traveling (apply for L).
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
            ["Admission letter", "Yes", "From your Chinese university"],
            ["JW201 or JW202 form", "Yes", "University applies for this"],
            ["Physical examination record", "Usually", "Some countries require pre-application"],
            ["Proof of funds", "Yes", "Higher threshold than X2"],
            ["No criminal record certificate", "Sometimes", "Required by some schools/centers"],
            ["Cover letter", "Recommended", "Study plans and post-graduation intent"],
            ["Previous Chinese visas", "If applicable", "May help if you have clean history"],
          ]}
        />
      </section>

      <section id="funds" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Financial Requirements</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Because you are staying longer, China wants stronger proof that you can support yourself:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Show at least <strong>$5,000–10,000</strong> (or equivalent) in your account</li>
          <li>Funds should be stable — avoid last-minute large deposits</li>
          <li>A sponsor can provide their bank statement plus a signed letter</li>
          <li>Full scholarship award letters satisfy this requirement completely</li>
          <li>CSC scholarship recipients get a separate process through their university</li>
        </ul>
      </section>

      <section id="exam" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Physical Examination</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The physical exam is a key difference between X1 and X2. Requirements vary:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li><strong>Some countries</strong> (e.g., US, UK, Australia) require a pre-application physical exam at an approved clinic</li>
          <li><strong>Other countries</strong> allow you to do the exam in China within 30 days of arrival</li>
          <li>The exam includes: blood test, chest X-ray, ECG, ultrasound, and general physical</li>
          <li>Cost: $50–150 depending on city</li>
        </ul>
        <p className="text-warm-gray leading-relaxed mt-4">
          Check with your visa center whether they need the physical exam record at the time of application. When in doubt, get it done before applying — it cannot hurt.
        </p>
      </section>

      <section id="age" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Age and Background</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          There is no hard age limit, but:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Applicants under 18 need a guardian in China or a notarized guardian letter</li>
          <li>Applicants over 60 may face extra scrutiny; a detailed study plan helps</li>
          <li>Previous visa overstays or rejections can complicate your application</li>
          <li>Certain nationalities face higher rejection rates; extra documentation helps</li>
        </ul>
      </section>

      <CTABox
        headline="Unsure if you meet the requirements?"
        description="We can review your situation and flag any issues before you apply."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
  </> );
}
