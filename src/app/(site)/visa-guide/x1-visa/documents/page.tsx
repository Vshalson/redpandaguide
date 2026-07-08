import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x1-visa/documents/" },
  
  title: "X1 Visa Documents Checklist",
  description: "Complete checklist of every document you need for an X1 visa: passport, photos, JW form, admission letter, bank statements, and all supporting materials.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x1-visa/documents.png", width: 1200, height: 630 }],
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
        headline: "X1 Visa Documents Checklist",
        description: "Every document you need for an X1 visa application: passport, photos, JW form, admission letter, bank statements, and more.",
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/x1-visa/documents/`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
          { "@type": "ListItem", position: 3, name: "X1 Visa", item: `${site.url}/visa-guide/x1-visa/` },
          { "@type": "ListItem", position: 4, name: "Documents" },
        ],
      }} />
    <ContentPage
      headline="X1 Visa Documents"
      subheadline="Every document explained with common mistakes."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X1 Visa", href: "/visa-guide/x1-visa/" }, { label: "Documents" }]}
      tocItems={[
        { label: "Passport", href: "#passport" },
        { label: "JW Form", href: "#jw" },
        { label: "Admission Letter", href: "#letter" },
        { label: "Physical Exam", href: "#exam" },
        { label: "Financial Proof", href: "#funds" },
        { label: "Police Registration", href: "#police" },
      ]}
    >
      <section id="passport" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Passport</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Same requirements as X2: 6+ months validity, blank pages, no damage. For X1, you also need enough validity to cover your entire program plus the residence permit processing time.
        </p>
        <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Tip</p>
          <p className="text-sm text-warm-gray">
            If your passport expires within 12 months of your program end date, renew it before applying. Transferring a residence permit to a new passport is a bureaucratic nightmare.
          </p>
        </div>
      </section>

      <section id="jw" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">JW201 / JW202 Form</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          This is the official Chinese government form that authorizes your study. Your university applies for it — you cannot do this yourself.
        </p>
        <DataTable
          headers={["Form", "Who gets it", "Processing time", "Valid for"]}
          rows={[
            ["JW201", "CSC scholarship students", "4–8 weeks", "6 months"],
            ["JW202", "Self-funded students", "4–8 weeks", "6 months"],
          ]}
        />
        <p className="text-warm-gray leading-relaxed mt-4">
          The JW form has an expiry date. If it expires before you apply for your visa, the university must apply for a new one. This is rare but can happen if delays pile up.
        </p>
      </section>

      <section id="letter" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Admission Letter</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Must be the original (not a copy) with the university's official red stamp and a signature. Check:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Your name matches your passport exactly</li>
          <li>Program dates are correct</li>
          <li>It specifies whether you are a degree student or language student</li>
          <li>The stamp is clear and not faded</li>
        </ul>
      </section>

      <section id="exam" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Physical Examination Record</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The Foreigner Physical Examination Form is a standardized document. It must be completed by a licensed doctor and stamped by the hospital or clinic.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          Some countries require this at the visa application stage; others accept a China-based exam after arrival. Check with your visa center.
        </p>
        <div className="rounded-lg bg-cream border border-stone p-4">
          <p className="text-sm font-medium text-charcoal">Tests included:</p>
          <ul className="text-sm text-warm-gray list-disc pl-5 mt-2 space-y-1">
            <li>Blood test (HIV, syphilis, liver function)</li>
            <li>Chest X-ray (tuberculosis screening)</li>
            <li>ECG</li>
            <li>Abdominal ultrasound</li>
            <li>General physical (height, weight, vision, blood pressure)</li>
          </ul>
        </div>
      </section>

      <section id="funds" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Financial Proof</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The threshold is higher than X2. Show:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Bank statements for the last 3–6 months</li>
          <li>Balance of $5,000–10,000 (or equivalent)</li>
          <li>Stable transaction history — no sudden suspicious deposits</li>
          <li>If sponsored: sponsor's bank statement, sponsor letter, sponsor's ID, and proof of relationship</li>
        </ul>
      </section>

      <section id="police" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Police Registration</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Not needed for the visa application, but essential for the residence permit. Within 24 hours of arriving at your accommodation:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Dorm students: the university registers you automatically</li>
          <li>Private renters: go to the local police station with passport, lease, and landlord's ID card</li>
          <li>Hotels: they register you at check-in (keep the receipt)</li>
        </ul>
        <p className="text-warm-gray leading-relaxed mt-4">
          The police give you a registration slip. You need this for your residence permit application. Do not lose it.
        </p>
      </section>

      <CTABox
        headline="Document anxiety?"
        description="We have a downloadable checklist for X1 applicants. Get in touch and we will send it to you."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
  </> );
}
