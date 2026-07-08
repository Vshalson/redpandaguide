import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x2-visa/documents/" },
  
  title: "X2 Visa Documents Checklist",
  description: "Complete list of every document needed for an X2 visa application: passport, photos, admission letter, financial proof, and any supporting paperwork needed.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x2-visa/documents.png", width: 1200, height: 630 }],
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
        headline: "X2 Visa Documents Checklist",
        description: "Every document you need for an X2 visa application: passport, photos, admission letter, and supporting paperwork.",
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/x2-visa/documents/`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
          { "@type": "ListItem", position: 3, name: "X2 Visa", item: `${site.url}/visa-guide/x2-visa/` },
          { "@type": "ListItem", position: 4, name: "Documents" },
        ],
      }} />
    <ContentPage
      headline="X2 Visa Documents"
      subheadline="Every document explained with common mistakes."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X2 Visa", href: "/visa-guide/x2-visa/" }, { label: "Documents" }]}
      tocItems={[
        { label: "Passport", href: "#passport" },
        { label: "Application Form", href: "#form" },
        { label: "Photo", href: "#photo" },
        { label: "Admission Letter", href: "#letter" },
        { label: "JW202 Form", href: "#jw202" },
        { label: "Proof of Funds", href: "#funds" },
        { label: "Flight Itinerary", href: "#flight" },
      ]}
    >
      <section id="passport" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Passport</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Your passport must be valid for at least 6 months beyond your intended entry date and have at least two blank pages. Damaged passports are often rejected outright.
        </p>
        <div className="rounded-lg bg-terra/5 border border-terra/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Common mistake</p>
          <p className="text-sm text-warm-gray">
            Water-damaged pages, loose binding, or stamps from restricted countries can trigger extra scrutiny. If your passport is worn, consider renewing before applying.
          </p>
        </div>
      </section>

      <section id="form" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Visa Application Form (V.2013)</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Fill this online at the CVASC website. Every field must be completed. "N/A" is acceptable for irrelevant fields; blanks are not.
        </p>
        <DataTable
          headers={["Field", "What to write", "Common mistake"]}
          rows={[
            ["Name", "Exactly as in passport", "Including middle names inconsistently"],
            ["Purpose of visit", "Study / Student", "Writing 'tourism' or 'business'"],
            ["Intended date of entry", "Realistic date", "Date before visa is ready"],
            ["Longest intended stay", "Course duration in days", "Writing '6 months' instead of '180 days'"],
            ["Itinerary", "School address + your housing", "Leaving blank"],
          ]}
        />
        <p className="text-warm-gray leading-relaxed mt-4">
          Print single-sided. Some centers reject double-sided prints. Sign with a black pen.
        </p>
      </section>

      <section id="photo" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Passport Photo</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The spec is strict: 33mm x 48mm, white background, no glasses, no smile, full face visible. US passport photos (2x2 inches) are rejected.
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Photo must be taken within the last 6 months</li>
          <li>Neutral expression, mouth closed</li>
          <li>Head should cover 50–70% of the photo height</li>
          <li>No headwear except for religious purposes (with proof)</li>
        </ul>
      </section>

      <section id="letter" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Admission Letter</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Your Chinese school issues this after you enroll and pay a deposit. It must include:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Your full name (matching passport exactly)</li>
          <li>Course name and duration</li>
          <li>School's official stamp and signature</li>
          <li>Date of issue</li>
        </ul>
        <p className="text-warm-gray leading-relaxed mt-4">
          If the letter is in Chinese, some centers accept it as-is; others want a translation. Call your center to confirm.
        </p>
      </section>

      <section id="jw202" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">JW202 Form</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The JW202 is an official government form issued by Chinese universities. Not all private language schools can provide this — they may issue a school-specific admission letter instead.
        </p>
        <p className="text-warm-gray leading-relaxed">
          Check with your visa center whether a JW202 is required or if a school letter suffices. Requirements vary by country and even by individual center.
        </p>
      </section>

      <section id="funds" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Proof of Funds</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Show you can support yourself without working. Accepted documents:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Personal bank statement (last 3 months, ~$3,000–5,000 balance)</li>
          <li>Sponsor letter + sponsor's bank statement + sponsor's ID</li>
          <li>Scholarship award letter</li>
          <li>Paid tuition receipt (counts toward proof)</li>
        </ul>
      </section>

      <section id="flight" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Flight Itinerary</h2>
        <p className="text-warm-gray leading-relaxed">
          A round-trip booking or proof of onward travel is usually required. Some centers accept a reservation without full payment; others want a paid ticket. If unsure, book a refundable fare.
        </p>
      </section>

      <CTABox
        headline="Worried about missing a document?"
        description="We have a complete checklist tailored to your nationality and school. Get in touch and we will review your document list."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
  </>
  );
}
