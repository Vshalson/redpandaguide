import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x2-visa/application-process/" },
  
  title: "X2 Visa Application Process",
  description: "Complete application process for the X2 visa: visa centers, appointments, document submission, and what to expect when visiting consulate for your appointment.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x2-visa/application-process.png", width: 1200, height: 630 }],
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
        headline: "X2 Visa Application Process",
        description: "Step-by-step process for applying for an X2 visa: visa centers, appointments, and what to expect on the day.",
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/x2-visa/application-process/`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
          { "@type": "ListItem", position: 3, name: "X2 Visa", item: `${site.url}/visa-guide/x2-visa/` },
          { "@type": "ListItem", position: 4, name: "Application Process" },
        ],
      }} />
    <ContentPage
      headline="X2 Application Process"
      subheadline="Step-by-step from admission letter to visa collection."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X2 Visa", href: "/visa-guide/x2-visa/" }, { label: "Application Process" }]}
      tocItems={[
        { label: "Overview", href: "#overview" },
        { label: "Step 1: Choose a School", href: "#step1" },
        { label: "Step 2: Apply and Pay Deposit", href: "#step2" },
        { label: "Step 3: Receive Documents", href: "#step3" },
        { label: "Step 4: Book Appointment", href: "#step4" },
        { label: "Step 5: Attend Appointment", href: "#step5" },
        { label: "Step 6: Collect Visa", href: "#step6" },
      ]}
    >
      <section id="overview" className="mb-10">
        <StepWizard
          steps={[
            { label: "Choose School" },
            { label: "Apply" },
            { label: "Get Docs" },
            { label: "Book" },
            { label: "Attend" },
            { label: "Collect" },
          ]}
          currentStep={0}
        />
      </section>

      <section id="step1" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Step 1: Choose a School</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Not all schools can issue the documents you need for an X2 visa. Confirm before paying anything:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Does the school have a license to enroll foreign students?</li>
          <li>Will they provide an admission letter <em>and</em> a JW202 form (or equivalent)?</li>
          <li>How long does document issuance take?</li>
          <li>Is the deposit refundable if your visa is rejected?</li>
        </ul>
        <div className="rounded-lg bg-terra/5 border border-terra/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Red flag</p>
          <p className="text-sm text-warm-gray">
            Some private schools promise visa documents but delay for months. Check reviews from past students. If a school asks for full tuition upfront before issuing documents, be cautious.
          </p>
        </div>
      </section>

      <section id="step2" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Step 2: Apply and Pay Deposit</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Most schools require a completed application form, passport copy, and a deposit. Deposits range from $200–500 and are usually deducted from your total tuition.
        </p>
        <p className="text-warm-gray leading-relaxed">
          Keep all receipts and email confirmations. You may need to show payment proof at the visa center.
        </p>
      </section>

      <section id="step3" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Step 3: Receive Documents</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Schools typically send documents by express courier (DHL, FedEx). Delivery takes 3–7 days internationally. Check everything immediately:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Is your name spelled exactly as in your passport?</li>
          <li>Are the dates correct?</li>
          <li>Does the admission letter have the school's official stamp?</li>
          <li>Is the JW202 form signed and stamped?</li>
        </ul>
        <p className="text-warm-gray leading-relaxed mt-4">
          Errors here are the #1 cause of visa delays. If anything is wrong, contact the school immediately for a corrected document.
        </p>
      </section>

      <section id="step4" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Step 4: Book Appointment</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Go to the China Visa Application Service Center (CVASC) website for your country. Create an account, fill the online form, and select an appointment slot.
        </p>
        <p className="text-warm-gray leading-relaxed">
          Peak seasons (July–August, December–January) fill up weeks in advance. Book as soon as you have your documents.
        </p>
      </section>

      <section id="step5" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Step 5: Attend Appointment</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Arrive 15 minutes early. Bring:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Your passport (original)</li>
          <li>Printed and signed application form</li>
          <li>Passport photo (correct size)</li>
          <li>All supporting documents (originals + copies)</li>
          <li>Cash or card for visa fee (check what your center accepts)</li>
        </ul>
        <p className="text-warm-gray leading-relaxed mt-4">
          The officer may ask basic questions: "Why do you want to study in China?" "Who is paying?" "Where will you live?" Answer calmly and concisely.
        </p>
      </section>

      <section id="step6" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Step 6: Collect Visa</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Standard processing: 4 working days. Express: 2–3 days. You will get a pickup slip with a date. Bring it and your ID.
        </p>
        <p className="text-warm-gray leading-relaxed">
          Check the visa sticker immediately. Verify your name, passport number, dates, and number of entries. Errors on the sticker are rare but can strand you at the border.
        </p>
      </section>

      <CTABox
        headline="Stuck on a step?"
        description="We have helped students through this process. Tell us where you are and what is blocking you."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
  </>
  );
}
