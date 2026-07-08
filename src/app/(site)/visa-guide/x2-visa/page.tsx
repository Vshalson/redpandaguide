import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x2-visa/" },
  
  title: "X2 Visa — Short-Term Student Visa",
  description: "Complete guide to the X2 short-term student visa: eligibility requirements, documents, application fees, and step-by-step process from enrollment to approval.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x2-visa.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { DataTable } from "@/components/ui/data-table";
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
          headline: "X2 Visa — Short-Term Student Visa",
          description: "Complete guide to the X2 visa for short-term study in China: requirements, documents, fees, and application process.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/visa-guide/x2-visa/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
            { "@type": "ListItem", position: 3, name: "X2 Visa" },
          ],
        }}
      />
    <ContentPage
      headline="X2 Visa Guide"
      subheadline="For short-term study (less than 6 months)"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X2 Visa" }]}
      tocItems={[
        { label: "What is the X2 Visa?", href: "#what" },
        { label: "Requirements", href: "#requirements" },
        { label: "Application Steps", href: "#steps" },
        { label: "Timeline", href: "#timeline" },
        { label: "Fees", href: "#fees" },
        { label: "Common Mistakes", href: "#mistakes" },
      ]}
    >
      <section id="what" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">What is the X2 Visa?</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The X2 visa is for short-term study in China — specifically, programs lasting less than 180 days. This covers most private language school courses, summer intensives, and semester exchanges.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          Unlike the X1 visa, the X2 does not require a physical examination or conversion to a residence permit after arrival. You enter on the visa, study, and leave before it expires. Simple.
        </p>
        <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Key facts</p>
          <ul className="text-sm text-warm-gray list-disc pl-5 space-y-1">
            <li>Valid for the duration of your course (up to 180 days)</li>
            <li>Single or double entry (varies by country)</li>
            <li>No residence permit required</li>
            <li>Cannot work legally on this visa</li>
            <li>Extensions possible in some cities, but not guaranteed</li>
          </ul>
        </div>
      </section>

      <section id="requirements" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Requirements</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The bar is lower than the X1 visa, but you still need to prove you are a genuine student with means to support yourself.
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Valid passport</strong> — With at least 6 months validity and blank pages.</li>
          <li><strong>Admission letter (JW202 or school letter)</strong> — Your school provides this after you enroll and pay a deposit.</li>
          <li><strong>Visa application form (Form V.2013)</strong> — Fill online, print, sign.</li>
          <li><strong>Recent passport photo</strong> — White background, 33mm x 48mm. Many photo shops in Chinatowns know the exact spec.</li>
          <li><strong>Proof of funds or sponsorship</strong> — Bank statement showing ~$3,000–5,000, or a sponsor letter with their bank statement.</li>
          <li><strong>Flight itinerary</strong> — Round-trip booking or proof of onward travel. Some centers accept a reservation without full payment.</li>
          <li><strong>Cover letter</strong> — Not always required, but strongly recommended. Explain why you want to study in China.</li>
        </ul>
      </section>

      <section id="steps" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Application Steps</h2>
        <ol className="space-y-4 text-warm-gray list-decimal pl-5">
          <li>
            <strong>Choose and enroll in a school</strong> — Apply directly to the language school or university. Most require a deposit ($200–500) before issuing the admission letter.
          </li>
          <li>
            <strong>Receive admission documents</strong> — The school sends you an admission letter and JW202 form (or a school-specific letter for short courses). This can take 1–4 weeks.
          </li>
          <li>
            <strong>Book your visa appointment</strong> — Use the China Visa Application Service Center website for your country. Appointments fill up in peak seasons.
          </li>
          <li>
            <strong>Prepare documents</strong> — Print everything. Double-check photo specs. Organize in a folder in the order listed on the website.
          </li>
          <li>
            <strong>Attend appointment</strong> — Arrive 15 minutes early. Bring cash for fees. Be polite but brief. Answer questions honestly.
          </li>
          <li>
            <strong>Collect passport</strong> — Standard processing is 4 working days. Express (2–3 days) costs extra.
          </li>
        </ol>
      </section>

      <section id="timeline" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Timeline</h2>
        <Timeline
          items={[
            { label: "Apply to school", description: "1–2 weeks" },
            { label: "Receive admission letter", description: "1–4 weeks" },
            { label: "Book visa appointment", description: "Same day" },
            { label: "Attend appointment", description: "30 min" },
            { label: "Collect visa", description: "4 working days" },
          ]}
        />
        <p className="text-warm-gray leading-relaxed mt-6">
          Total time from school application to visa in hand: <strong>4–8 weeks</strong>. Start at least 2 months before your course begins.
        </p>
      </section>

      <section id="fees" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Fees</h2>
        <DataTable
          headers={["Fee", "Amount (USD)", "Notes"]}
          rows={[
            ["School deposit", "$200–500", "Usually deducted from tuition"],
            ["Visa application fee", "$140", "Varies by nationality; US citizens pay more"],
            ["Express processing", "$25–50", "Optional; 2–3 day turnaround"],
            ["Photo printing", "$10–15", "If you do not bring your own"],
            ["Document copies", "$5–10", "Bring your own to save money"],
            ["Flight (round trip)", "$500–1,200", "Varies wildly by season and origin"],
          ]}
        />
      </section>

      <section id="mistakes" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Common Mistakes</h2>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Wrong photo size</strong> — The 33x48mm spec is specific. US passport photos (2x2 inches) are rejected. Get the right size.</li>
          <li><strong>Incomplete application form</strong> — Every field must be filled. "N/A" is better than blank. Print double-sided? Some centers reject this.</li>
          <li><strong>Insufficient funds proof</strong> — Show a buffer above the minimum. A $3,001 balance looks suspicious.</li>
          <li><strong>Applying too late</strong> — Peak season (July–August) means appointment slots vanish. Book early.</li>
        </ul>
      </section>

      <div className="flex flex-wrap gap-4 my-8">
        <Link href="/visa-guide/x2-visa/requirements/" className="inline-flex items-center gap-2 rounded-md bg-cream border border-stone px-4 py-2 text-sm font-medium text-charcoal hover:border-teal transition-colors">
          Requirements <ArrowRight className="w-4 h-4" />
        </Link>
        <Link href="/visa-guide/x2-visa/documents/" className="inline-flex items-center gap-2 rounded-md bg-cream border border-stone px-4 py-2 text-sm font-medium text-charcoal hover:border-teal transition-colors">
          Documents <ArrowRight className="w-4 h-4" />
        </Link>
        <Link href="/visa-guide/x2-visa/timeline/" className="inline-flex items-center gap-2 rounded-md bg-cream border border-stone px-4 py-2 text-sm font-medium text-charcoal hover:border-teal transition-colors">
          Timeline <ArrowRight className="w-4 h-4" />
        </Link>
        <Link href="/visa-guide/x2-visa/fees/" className="inline-flex items-center gap-2 rounded-md bg-cream border border-stone px-4 py-2 text-sm font-medium text-charcoal hover:border-teal transition-colors">
          Fees <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <CTABox
        headline="Still have questions?"
        description="Every country has quirks. Tell us where you are applying from and we will point you to the right steps."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
    </>
  );
}
