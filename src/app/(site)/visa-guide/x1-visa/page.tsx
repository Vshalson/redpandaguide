import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x1-visa/" },
  
  title: "X1 Visa — Long-Term Student Visa",
  description: "Complete guide to the X1 long-term student visa: eligibility, required documents, timeline, and step-by-step application process for studying Mandarin in China.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x1-visa.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { Timeline } from "@/components/ui/timeline";
import { CTABox } from "@/components/ui/cta-box";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";
export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "X1 Visa — Long-Term Student Visa",
          description: "Complete guide to the X1 visa for long-term study in China: requirements, documents, timeline, and application process.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/visa-guide/x1-visa/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
            { "@type": "ListItem", position: 3, name: "X1 Visa" },
          ],
        }}
      />
    <ContentPage
      headline="X1 Visa Guide"
      subheadline="For long-term study (6+ months)"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X1 Visa" }]}
      tocItems={[
        { label: "What is the X1 Visa?", href: "#what" },
        { label: "Requirements", href: "#requirements" },
        { label: "Application Steps", href: "#steps" },
        { label: "After Arrival", href: "#arrival" },
        { label: "Timeline", href: "#timeline" },
      ]}
    >
      <section id="what" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">What is the X1 Visa?</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The X1 visa is for long-term academic study in China — programs lasting 6 months or more. This includes university degree programs, long-term language courses, and research fellowships.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          Unlike the X2, the X1 is a single-entry visa valid for 30 days. Your goal is to enter China, then convert it to a residence permit within those 30 days. The residence permit is what actually lets you stay long-term.
        </p>
        <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Key facts</p>
          <ul className="text-sm text-warm-gray list-disc pl-5 space-y-1">
            <li>Valid for 30 days from entry (single entry)</li>
            <li>Must convert to residence permit within 30 days</li>
            <li>Requires a physical examination in China</li>
            <li>Multiple entry possible after residence permit is issued</li>
            <li>Cannot work legally without additional authorization</li>
          </ul>
        </div>
      </section>

      <section id="requirements" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Requirements</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The X1 has stricter requirements than the X2 because you are staying longer and will receive a residence permit.
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Valid passport</strong> — 6+ months validity, blank pages</li>
          <li><strong>Admission letter</strong> — From a Chinese university or licensed school</li>
          <li><strong>JW201 or JW202 form</strong> — Official government form; your school applies for this on your behalf</li>
          <li><strong>Physical examination record</strong> — Some countries require this before applying; others accept a China-based exam</li>
          <li><strong>Proof of funds</strong> — Higher threshold than X2; typically $5,000–10,000 or scholarship proof</li>
          <li><strong>No criminal record certificate</strong> — Required by some schools and some visa centers</li>
          <li><strong>Cover letter</strong> — Explaining your study plans and post-graduation intentions</li>
        </ul>
      </section>

      <section id="steps" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Application Steps</h2>
        <ol className="space-y-4 text-warm-gray list-decimal pl-5">
          <li><strong>Apply to a Chinese university</strong> — Degree programs have deadlines (usually January–March for September intake). Language programs are more flexible.</li>
          <li><strong>Receive admission letter and JW form</strong> — Universities handle JW form applications. This can take 4–8 weeks.</li>
          <li><strong>Book visa appointment</strong> — Same process as X2, but tell them you are applying for X1.</li>
          <li><strong>Attend appointment with all documents</strong> — The physical exam requirement varies by country. Ask your center.</li>
          <li><strong>Collect visa</strong> — 4 working days standard.</li>
        </ol>
      </section>

      <section id="arrival" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">After Arrival: The 30-Day Countdown</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          This is where many students panic. You have 30 days from entry to convert your X1 visa to a residence permit. Here is what happens:
        </p>
        <ol className="space-y-4 text-warm-gray list-decimal pl-5">
          <li><strong>Physical examination</strong> — Done at an International Travel Health Care Center in your city. Takes 3–5 working days for results. Cost: $50–150.</li>
          <li><strong>Register with local police</strong> — If you are renting privately, register at the local police station within 24 hours. Dorm residents: the school handles this.</li>
          <li><strong>Submit residence permit application</strong> — Your school's international office usually helps with this. You will need: passport, visa, admission letter, physical exam results, housing registration, photos, and application form.</li>
          <li><strong>Collect residence permit</strong> — Takes 5–10 working days. Your passport will have a new sticker with your photo and permit details.</li>
        </ol>
        <div className="rounded-lg bg-terra/5 border border-terra/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Critical</p>
          <p className="text-sm text-warm-gray">
            Do not let your 30-day visa expire while waiting for the residence permit. Start the physical exam within the first week. If delays happen, visit the PSB before day 25 to explain and request an extension.
          </p>
        </div>
      </section>

      <section id="timeline" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Timeline</h2>
        <Timeline
          items={[
            { label: "Apply to university", description: "3–6 months before intake" },
            { label: "Receive admission + JW form", description: "4–8 weeks" },
            { label: "Book visa appointment", description: "Same day" },
            { label: "Attend appointment", description: "30 minutes" },
            { label: "Collect X1 visa", description: "4 working days" },
            { label: "Fly to China", description: "Before visa expiry" },
            { label: "Physical examination", description: "3–5 days" },
            { label: "Residence permit issued", description: "5–10 days" },
          ]}
        />
        <p className="text-warm-gray leading-relaxed mt-6">
          <strong>Total from university application to residence permit: 3–6 months.</strong> Start early.
        </p>
      </section>

      <div className="flex flex-wrap gap-4 my-8">
        <Link href="/visa-guide/x1-visa/requirements/" className="inline-flex items-center gap-2 rounded-md bg-cream border border-stone px-4 py-2 text-sm font-medium text-charcoal hover:border-teal transition-colors">
          Requirements <ArrowRight className="w-4 h-4" />
        </Link>
        <Link href="/visa-guide/x1-visa/documents/" className="inline-flex items-center gap-2 rounded-md bg-cream border border-stone px-4 py-2 text-sm font-medium text-charcoal hover:border-teal transition-colors">
          Documents <ArrowRight className="w-4 h-4" />
        </Link>
        <Link href="/visa-guide/x1-visa/timeline/" className="inline-flex items-center gap-2 rounded-md bg-cream border border-stone px-4 py-2 text-sm font-medium text-charcoal hover:border-teal transition-colors">
          Timeline <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <CTABox
        headline="X1 feels complicated?"
        description="It is, but thousands of students do it every year. We can walk you through the full process."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
    </>
  );
}
