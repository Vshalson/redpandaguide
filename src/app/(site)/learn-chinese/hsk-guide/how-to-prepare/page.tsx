import type { Metadata } from "next";
import { ContentPage } from "@/components/sections/content-page";
import { JsonLd } from "@/components/json-ld";
import { CTABox } from "@/components/ui/cta-box";
import { Timeline } from "@/components/ui/timeline";
import { StepWizard } from "@/components/ui/step-wizard";
import { DataTable } from "@/components/ui/data-table";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/hsk-guide/how-to-prepare/" },
  title: "How to Prepare for the HSK",
  description:
    "HSK study plans, textbooks, apps, and mock exams for passing the HSK exam. Practical advice for self-study and classroom learners from placement to test day.",
  openGraph: {
    images: [
      {
        url: "/og/learn-chinese/hsk-guide/how-to-prepare.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "How to Prepare for the HSK",
          description:
            "HSK study plans, textbooks, apps, and mock exams for passing the HSK exam. Practical advice for self-study and classroom learners from placement to test day.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/learn-chinese/hsk-guide/how-to-prepare/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Learn Chinese",
              item: `${site.url}/learn-chinese/`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "HSK Guide",
              item: `${site.url}/learn-chinese/hsk-guide/`,
            },
            { "@type": "ListItem", position: 4, name: "How to Prepare" },
          ],
        }}
      />
      <ContentPage
        headline="How to Prepare for the HSK"
        subheadline="A practical guide from placement to test day"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learn Chinese", href: "/learn-chinese/" },
          { label: "HSK Guide", href: "/learn-chinese/hsk-guide/" },
          { label: "How to Prepare" },
        ]}
        tocItems={[
          { label: "Prep Timeline", href: "#timeline" },
          { label: "The 5 Prep Steps", href: "#steps" },
          { label: "Study Materials", href: "#materials" },
          { label: "Textbooks", href: "#textbooks" },
          { label: "Apps & Tools", href: "#apps" },
          { label: "Time & Cost", href: "#time" },
          { label: "Final Tips", href: "#tips" },
        ]}
      >
        <section id="timeline" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Prep Timeline
          </h2>
          <p className="text-warm-gray leading-relaxed mb-6">
            Most HSK candidates need 3-6 months of consistent study per level.
            Here is the typical arc from start to test day.
          </p>
          <Timeline
            items={[
              {
                label: "Placement Test",
                description:
                  "Take a free online test to find your current HSK level.",
              },
              {
                label: "Daily Study",
                description:
                  "30-60 minutes of vocabulary, grammar, and listening practice.",
              },
              {
                label: "Mock Exams",
                description:
                  "Take 3-5 full practice tests under timed conditions.",
              },
              {
                label: "Register",
                description:
                  "Book your test date at an official HSK center.",
              },
              {
                label: "Take the Test",
                description:
                  "Arrive early, bring ID, stay calm -- you are ready.",
              },
            ]}
          />
        </section>

        <section id="steps" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            The 5 Prep Steps
          </h2>
          <p className="text-warm-gray leading-relaxed mb-6">
            A high-level look at the stages every HSK student goes through.
          </p>
          <StepWizard
            steps={[
              { label: "Assess level" },
              { label: "Pick materials" },
              { label: "Daily study" },
              { label: "Mock exams" },
              { label: "Register & test" },
            ]}
            currentStep={0}
          />
        </section>

        <section id="materials" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Study Materials
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            These are the resources most HSK students use to prepare. You do not
            need everything -- pick what fits your study style and budget.
          </p>
        </section>

        <section id="textbooks" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Recommended Textbooks
          </h2>
          <p className="text-warm-gray leading-relaxed mb-6">
            The <strong>HSK Standard Course</strong> (by Jiang Liping, Beijing
            Language and Culture University Press) is the official textbook
            series used by most students and schools. Each level has a textbook
            and a workbook with audio.
          </p>
          <DataTable
            headers={["HSK Level", "Textbook", "Vocabulary", "Estimated Study Time"]}
            rows={[
              ["HSK 1", "HSK Standard Course 1", "150 words", "4-6 weeks (estimate)"],
              ["HSK 2", "HSK Standard Course 2", "300 words total", "6-8 weeks (estimate)"],
              ["HSK 3", "HSK Standard Course 3", "600 words total", "8-12 weeks (estimate)"],
              ["HSK 4", "HSK Standard Course 4", "1,200 words total", "12-16 weeks (estimate)"],
              ["HSK 5", "HSK Standard Course 5", "2,500 words total", "16-20 weeks (estimate)"],
              ["HSK 6", "HSK Standard Course 6", "5,000+ words total", "20+ weeks (estimate)"],
            ]}
            caption="Textbook levels and estimated study time. Actual time varies by learner."
          />
        </section>

        <section id="apps" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Apps and Digital Tools
          </h2>
          <p className="text-warm-gray leading-relaxed mb-6">
            A few apps that HSK students use daily:
          </p>
          <ul className="space-y-4 text-warm-gray">
            <li>
              <strong>Pleco</strong> -- The most popular Chinese dictionary app.
              Built-in flashcard system works with HSK word lists. Free with
              paid add-ons.
            </li>
            <li>
              <strong>Skritter</strong> -- Handwriting practice for Chinese
              characters. Teaches stroke order and recognition.
              Subscription-based.
            </li>
            <li>
              <strong>SuperTest (HSK Online)</strong> -- Mock exams and practice
              questions for all HSK levels. Follows the official test format.
              Includes listening, reading, and writing sections.
            </li>
          </ul>
        </section>

        <section id="time" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Time and Cost Estimates
          </h2>
          <p className="text-warm-gray leading-relaxed mb-6">
            Here is what a typical non-intensive HSK prep plan looks like:
          </p>
          <DataTable
            headers={["Item", "Details", "Estimated Cost"]}
            rows={[
              ["Daily study time", "30-60 minutes, 5-6 days per week", "Free"],
              [
                "Textbook + workbook (per level)",
                "HSK Standard Course series",
                "50-120 yuan (estimate)",
              ],
              [
                "Mock exam papers",
                "3-5 full practice tests",
                "30-80 yuan (estimate)",
              ],
              [
                "Tutor (optional)",
                "1-2 sessions per week",
                "80-200 yuan/hr (estimate)",
              ],
              [
                "HSK exam fee",
                "Varies by level and country",
                "150-600 yuan (estimate)",
              ],
            ]}
            caption="Cost estimates based on typical China prices. International prices may differ."
          />
        </section>

        <section id="tips" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Final Tips
          </h2>
          <ul className="space-y-4 text-warm-gray leading-relaxed">
            <li>
              <strong>Start with the vocabulary.</strong> HSK tests words you
              know more than grammar rules. Use spaced repetition (Pleco
              flashcards or Anki) to review daily.
            </li>
            <li>
              <strong>Practice listening early.</strong> Get used to the speed
              and accent of the audio recordings. Listen to Chinese podcasts or
              videos in the background.
            </li>
            <li>
              <strong>Simulate exam conditions.</strong> Take at least 3 full
              mock exams with a timer before the real test. It makes a big
              difference.
            </li>
            <li>
              <strong>Register early.</strong> Test centers can fill up,
              especially in big cities. Book at least 4-6 weeks before the exam
              date.
            </li>
          </ul>
        </section>

        <CTABox
          headline="Ready to take the next step?"
          description="Some HSK levels qualify for specific student visas. See which HSK score you need and how it affects your visa options."
          buttonText="HSK and Visas"
          href="/learn-chinese/hsk-guide/hsk-and-visas/"
        />
      </ContentPage>
    </>
  );
}
