import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x1-visa/application-process/" },
  
  title: "X1 Visa Application Process",
  description: "Complete step-by-step process for applying for an X1 visa: where to apply, appointments, interview expectations, and processing times for long-term study.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x1-visa/application-process.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { StepWizard } from "@/components/ui/step-wizard";
import { CTABox } from "@/components/ui/cta-box";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";

export default function Page() {
  return (<>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "X1 Visa Application Process",
        description: "Step-by-step process for applying for an X1 visa: where to apply, appointments, interviews, and processing times.",
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/x1-visa/application-process/`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
          { "@type": "ListItem", position: 3, name: "X1 Visa", item: `${site.url}/visa-guide/x1-visa/` },
          { "@type": "ListItem", position: 4, name: "Application Process" },
        ],
      }} />
    <ContentPage
      headline="X1 Application Process"
      subheadline="Step-by-step from admission letter to residence permit."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X1 Visa", href: "/visa-guide/x1-visa/" }, { label: "Application Process" }]}
      tocItems={[
        { label: "Overview", href: "#overview" },
        { label: "Phase 1: Before China", href: "#before" },
        { label: "Phase 2: First 30 Days", href: "#after" },
        { label: "Common Pitfalls", href: "#pitfalls" },
      ]}
    >
      <section id="overview" className="mb-10">
        <StepWizard
          steps={[
            { label: "Apply to Uni" },
            { label: "Get JW Form" },
            { label: "Visa Appt" },
            { label: "Fly to China" },
            { label: "Health Check" },
            { label: "Residence Permit" },
          ]}
          currentStep={0}
        />
      </section>

      <section id="before" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Phase 1: Before China</h2>

        <h3 className="font-medium text-charcoal mb-2 mt-6">1. Apply to a Chinese University</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          Degree programs have strict deadlines, usually January–March for September intake. Language programs are more flexible but still require 2–3 months lead time.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">2. Receive Admission Letter and JW Form</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          The JW201 (for scholarship students) or JW202 (for self-funded students) is applied for by your university. This is the slowest step — 4–8 weeks is normal.
        </p>
        <div className="rounded-lg bg-terra/5 border border-terra/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Red flag</p>
          <p className="text-sm text-warm-gray">
            If your university delays the JW form beyond 8 weeks, escalate politely but firmly. Some schools process these in batches and yours may have been missed.
          </p>
        </div>

        <h3 className="font-medium text-charcoal mb-2 mt-6">3. Book Visa Appointment</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          Use the CVASC website. The process is identical to X2 but select "X1" as your visa type. Bring all documents plus any physical exam records if required by your center.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">4. Attend Appointment</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          The officer may ask more questions for X1 than X2: "Why this university?" "Who is funding you?" "What will you do after graduation?" Be honest and concise.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">5. Collect Visa and Fly</h3>
        <p className="text-warm-gray leading-relaxed">
          Your X1 visa is valid for 30 days from entry. Do not enter China more than 30 days before your program starts, or your visa may expire before classes begin.
        </p>
      </section>

      <section id="after" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Phase 2: First 30 Days in China</h2>

        <h3 className="font-medium text-charcoal mb-2 mt-6">Day 1–3: Register and Settle</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          If staying in a dorm, the university handles police registration. If renting privately, go to the local police station within 24 hours with your passport, lease, and landlord's ID. This is not optional — fines apply.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">Day 3–7: Physical Examination</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          Go to the International Travel Health Care Center in your city. Bring passport, photos, and cash. The exam takes 2–3 hours. Results come in 3–5 working days.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">Day 7–14: Submit Residence Permit Application</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          Your university's international office usually handles this. They need: passport, visa, admission letter, physical exam results, police registration, photos, and forms. Double-check everything before submission.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">Day 14–25: Wait</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          Standard processing is 5–10 working days. Your passport is held by the PSB during this time, so you cannot travel internationally.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">Day 25–30: Collect Residence Permit</h3>
        <p className="text-warm-gray leading-relaxed">
          You get a sticker in your passport with your photo, address, and permit validity (usually matching your program length). Now you can travel freely in and out of China.
        </p>
      </section>

      <section id="pitfalls" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Common Pitfalls</h2>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Entering too early:</strong> If you arrive 35 days before classes start, your 30-day visa expires before you can convert it. Time your flight carefully.</li>
          <li><strong>Missing police registration:</strong> Some students skip this and face fines or delays at the PSB.</li>
          <li><strong>Wrong physical exam center:</strong> Only certain hospitals are authorized. Your university will tell you which one.</li>
          <li><strong>Losing the pickup slip:</strong> The PSB gives you a slip when you submit. You need it to collect your permit. Photograph it immediately.</li>
        </ul>
      </section>

      <CTABox
        headline="Worried about the 30-day window?"
        description="It is tight but manageable. We can give you a day-by-day checklist for your first month in China."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
  </> );
}
