import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/study-in-china/how-to-find-a-school/" },

  title: "How to Find a School in China | Red Panda Guide",
  description: "Complete step-by-step guide to finding a Mandarin school in China. University vs private programs, city choice, rankings, entry requirements, and how to apply.",
  openGraph: {
    images: [{ url: "/og/study-in-china/how-to-find-a-school.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { JsonLd } from "@/components/json-ld";
import { DataTable } from "@/components/ui/data-table";
import { CTABox } from "@/components/ui/cta-box";
import { StepWizard } from "@/components/ui/step-wizard";

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "How to Find a School in China",
          description:
            "Complete step-by-step guide to finding a Mandarin school in China. University vs private programs, city choice, rankings, entry requirements, and how to apply.",
          author: { "@type": "Person", name: "Ryan Holt" },
          publisher: { "@type": "Organization", name: "Red Panda Guide" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://redpandaguide.com/" },
            {
              "@type": "ListItem",
              position: 2,
              name: "Study in China",
              item: "https://redpandaguide.com/study-in-china/",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "How to Find a School",
            },
          ],
        }}
      />
      <ContentPage
        headline="How to Find a School in China"
        subheadline="A practical five-step process to pick the right Mandarin program."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Study in China", href: "/study-in-china/" },
          { label: "How to Find a School" },
        ]}
        tocItems={[
          { label: "The Process at a Glance", href: "#process" },
          { label: "Step 1: Decide Your Goals", href: "#decide-goals" },
          { label: "Step 2: Choose a City", href: "#choose-city" },
          { label: "Step 3: Shortlist Schools", href: "#shortlist-schools" },
          { label: "Step 4: Check Requirements", href: "#check-requirements" },
          { label: "Step 5: Apply", href: "#apply" },
          { label: "Honest Note", href: "#honest-note" },
        ]}
      >
        <section id="process" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            The Process at a Glance
          </h2>
          <p className="text-warm-gray leading-relaxed mb-6">
            Finding the right Mandarin school is not hard, but it takes some
            research. There are hundreds of programs across China. The best one
            for you depends on your goals, budget, and preferred city.
          </p>
          <StepWizard
            steps={[
              { label: "Decide goals" },
              { label: "Choose city" },
              { label: "Shortlist schools" },
              { label: "Check requirements" },
              { label: "Apply" },
            ]}
            currentStep={0}
            orientation="horizontal"
          />
        </section>

        <section id="decide-goals" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Step 1: Decide Your Goals
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Before picking a school, ask yourself why you want to study Chinese.
            Your answer determines which type of program fits best.
          </p>
          <h3 className="font-serif text-xl text-charcoal mb-3">
            University Language Programs
          </h3>
          <p className="text-warm-gray leading-relaxed mb-4">
            Most Chinese universities have a language center that offers semester
            or year-long Mandarin courses. These programs are structured, follow
            a fixed curriculum, and often include cultural activities. You get a
            student visa (X1 or X2), campus access, and a dormitory option.
            University programs work well if you want a traditional classroom
            experience and plan to study for at least one semester.
          </p>
          <h3 className="font-serif text-xl text-charcoal mb-3">
            Private Language Schools
          </h3>
          <p className="text-warm-gray leading-relaxed mb-6">
            Private schools are more flexible. You can start any Monday, study
            for as little as one week, and choose between group classes or
            one-on-one tutoring. They tend to cost more per week but let you
            move faster. Some also help with visa documents. Private schools are
            a good fit if you have a tight schedule or want intensive speaking
            practice.
          </p>
          <DataTable
            headers={["Program Type", "Typical Duration", "Typical Cost (Estimate)"]}
            rows={[
              [
                "University language program",
                "1 semester to 2 years",
                "¥8,000 - ¥25,000 per semester",
              ],
              [
                "Private language school (group)",
                "1 week to 1 year",
                "¥1,500 - ¥4,000 per week",
              ],
              [
                "Private language school (1-on-1)",
                "1 week to 1 year",
                "¥300 - ¥600 per hour",
              ],
              [
                "Summer/winter intensive",
                "2 to 8 weeks",
                "¥3,000 - ¥10,000 total",
              ],
            ]}
            caption="Typical program types and cost ranges. Prices vary by city and school."
          />
        </section>

        <section id="choose-city" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Step 2: Choose a City
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            China is huge. The city you pick shapes your cost of living,
            lifestyle, and even the local dialect you will hear on the street.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            Beijing has the most &ldquo;standard&rdquo; Mandarin, but winters are cold.
            Shanghai is international and expensive. Guangzhou and Shenzhen are
            warm, affordable, and close to Hong Kong. Chengdu is laid-back with
            amazing food. Smaller cities like Kunming or Foshan offer lower costs
            and fewer English speakers, which means more immersion.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Think about climate, budget, and your personal interests. A city you
            enjoy living in will keep you motivated to study.
          </p>
        </section>

        <section id="shortlist-schools" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Step 3: Shortlist Schools
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Once you know your program type and city, make a shortlist of 3 to 5
            schools. Here is what to check for each:
          </p>
          <ul className="list-disc pl-6 text-warm-gray leading-relaxed space-y-2 mb-4">
            <li>
              <strong className="text-charcoal">Accreditation.</strong> University
              programs are accredited by the Chinese Ministry of Education.
              Private schools vary widely — look for ones with a proven track
              record and positive student reviews.
            </li>
            <li>
              <strong className="text-charcoal">Class size and hours.</strong> How
              many students per class? How many hours of instruction per week?
              Smaller classes mean more speaking time.
            </li>
            <li>
              <strong className="text-charcoal">Curriculum and pace.</strong> Does
              the school use textbooks like &ldquo;HSK Standard Course&rdquo;? Can you
              switch levels if the pace is too fast or too slow?
            </li>
            <li>
              <strong className="text-charcoal">Location within the city.</strong> A
              school on the far edge of town means long commutes. Check whether
              the campus is near public transit.
            </li>
            <li>
              <strong className="text-charcoal">Cost and hidden fees.</strong> Ask
              about registration fees, textbook costs, visa document fees, and
              deposits before you enroll.
            </li>
          </ul>
          <p className="text-warm-gray leading-relaxed">
            Read recent reviews from current or former students. Reddit, Chinese
            language forums, and Google Maps reviews can be more honest than the
            school&apos;s own website.
          </p>
        </section>

        <section id="check-requirements" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Step 4: Check Entry Requirements
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Different programs have different entry rules. For most university
            language programs you need:
          </p>
          <ul className="list-disc pl-6 text-warm-gray leading-relaxed space-y-2 mb-4">
            <li>A high school diploma (or equivalent)</li>
            <li>
              A valid passport (with at least 6 months before expiry)
            </li>
            <li>
              Completed application form and application fee (typically ¥400 to
              ¥800)
            </li>
            <li>
              Two passport-sized photos and a scanned copy of your passport ID
              page
            </li>
            <li>
              Proof of financial support (bank statement showing enough funds
              for tuition and living costs)
            </li>
          </ul>
          <p className="text-warm-gray leading-relaxed mb-4">
            Private language schools are usually more relaxed. Many accept
            students with no prior Chinese study and do not ask for a high school
            diploma. Some require you to be at least 18, but some accept
            students as young as 16 with parental consent.
          </p>
          <p className="text-warm-gray leading-relaxed">
            For both types, if you need a student visa (X1 or X2), the school
            must issue an official{" "}
            <em className="text-charcoal not-italic">JW202 form</em> or equivalent
            admission notice. Always confirm visa support before you apply.
          </p>
        </section>

        <section id="apply" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Step 5: Apply
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Once your shortlist is ready, apply to 2 or 3 schools. This gives
            you a backup in case one program is full or the visa paperwork falls
            through.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            <strong className="text-charcoal">Timing.</strong> University semester
            start dates are usually September (fall) and February (spring).
            Apply 2 to 3 months ahead. Private schools accept applications year
            round, but giving them 2 to 4 weeks notice is polite and practical.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            <strong className="text-charcoal">Documents.</strong> Most schools
            accept applications by email. Send everything as scans or photos.
            Keep copies of everything you send. If the school asks for original
            documents by mail, use a trackable courier service.
          </p>
          <p className="text-warm-gray leading-relaxed">
            <strong className="text-charcoal">After acceptance.</strong> The school
            will send you an admission letter and a visa application form. Take
            these to your nearest Chinese embassy or visa center to apply for
            your student visa. Processing takes 4 to 7 business days in most
            countries.
          </p>
        </section>

        <section id="honest-note" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Honest Note
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Red Panda Guide earns from referrals when you sign up with
            partner schools. That said, every recommendation on this site is
            independent. We only list schools we would study at ourselves. If a
            program does not meet our standards, we do not recommend it —
            regardless of any partnership.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Our goal is to help you find the right fit. If a school is not right
            for you, we will tell you honestly.
          </p>
        </section>

        <CTABox
          headline="Not Sure Where to Start?"
          description="Tell us about your goals and budget. We will help you find schools that match what you need."
          buttonText="Get Matched"
          href="/get-matched/"
        />
      </ContentPage>
    </>
  );
}
