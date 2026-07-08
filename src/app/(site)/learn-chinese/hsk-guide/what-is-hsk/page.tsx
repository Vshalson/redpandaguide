import type { Metadata } from "next";
import { ContentPage } from "@/components/sections/content-page";
import { JsonLd } from "@/components/json-ld";
import { DataTable } from "@/components/ui/data-table";
import { StatCallout } from "@/components/ui/stat-callout";
import { CTABox } from "@/components/ui/cta-box";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/hsk-guide/what-is-hsk/" },
  title: "What Is the HSK? The Official Chinese Proficiency Test Explained",
  description: "The official Mandarin proficiency test for Chinese. Who administers it, HSK levels 1-6, exam format, and why students need it for university and visas.",
  openGraph: {
    images: [{ url: "/og/learn-chinese/hsk-guide/what-is-hsk.png", width: 1200, height: 630 }],
  },
};

const route = "/learn-chinese/hsk-guide/what-is-hsk/";

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "What Is the HSK? The Official Chinese Proficiency Test Explained",
          description: "The official Mandarin proficiency test for Chinese. Who administers it, HSK levels 1-6, exam format, and why students need it for university and visas.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}${route}`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Learn Chinese", item: `${site.url}/learn-chinese/` },
            { "@type": "ListItem", position: 3, name: "HSK Guide", item: `${site.url}/learn-chinese/hsk-guide/` },
            { "@type": "ListItem", position: 4, name: "What Is HSK" },
          ],
        }}
      />
      <ContentPage
        headline="What Is the HSK?"
        subheadline="The official Chinese proficiency test explained in plain English."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learn Chinese", href: "/learn-chinese/" },
          { label: "HSK Guide", href: "/learn-chinese/hsk-guide/" },
          { label: "What Is HSK" },
        ]}
        tocItems={[
          { label: "What Is the HSK?", href: "#what-is-the-hsk" },
          { label: "Who Administers It", href: "#who-administers-it" },
          { label: "Why HSK Matters", href: "#why-it-matters" },
          { label: "Levels Overview", href: "#levels-overview" },
          { label: "Exam Structure", href: "#exam-structure" },
        ]}
      >
        <section id="what-is-the-hsk" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">What Is the HSK?</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            HSK stands for{" "}
            <strong>Hanyu Shuiping Kaoshi</strong> (&#x6C49;&#x8BED;&#x6C34;&#x5E73;&#x8003;&#x8BD5;) —{' '}
            &quot;Chinese Language Proficiency Test.&quot; It is the official standardized test of Chinese
            (Mandarin) proficiency for non-native speakers. Think of it as the Chinese equivalent of
            the TOEFL or IELTS.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            The HSK tests your ability to use Chinese in daily life, academic, and professional
            settings. It covers listening, reading, and (at higher levels) writing. A passing score
            earns you a certificate recognized by Chinese universities, employers, and government
            bodies worldwide.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Most students take the HSK to study in China, apply for scholarships, or meet visa
            requirements. But even if you are learning Chinese for personal reasons, the HSK gives
            you a clear goal and a way to measure your progress.
          </p>
        </section>

        <section id="who-administers-it" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Who Administers the HSK?</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            The HSK is administered by the <strong>Center for Language Education and Cooperation</strong>{" "}
            (CLEC), formerly known as Hanban. CLEC is a government-affiliated body under the Chinese
            Ministry of Education. The test was developed in partnership with{" "}
            <strong>Beijing Language and Culture University</strong> (BLCU), the university
            specializing in teaching Chinese to international students.
          </p>
          <p className="text-warm-gray leading-relaxed">
            The test is offered at testing centers in over 100 countries. You can register through your
            local Confucius Institute, a partner university, or directly through the official HSK exam
            service website. Test dates are scheduled regularly throughout the year — typically once a
            month in major cities.
          </p>
        </section>

        <section id="why-it-matters" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Why HSK Matters for Students</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Your HSK score opens or closes doors. Here is what it affects:
          </p>
          <ul className="space-y-3 text-warm-gray list-disc pl-5 mb-6">
            <li>
              <strong>University admission</strong> — Chinese universities require a minimum HSK level
              for Chinese-taught degree programs. HSK 4 is typically the minimum for undergraduate
              programs. HSK 5 or 6 is expected for graduate-level study.
            </li>
            <li>
              <strong>Visa and residence</strong> — A student visa (X1 or X2) does not need an HSK
              score, but a work visa or permanent residence application often benefits from one. Some
              residence permit renewals factor in Chinese language ability.
            </li>
            <li>
              <strong>Scholarships</strong> — The Chinese Government Scholarship (CSC), Confucius
              Institute Scholarship, and many provincial scholarships require a minimum HSK level. A
              higher score improves your chances significantly.
            </li>
            <li>
              <strong>Job applications</strong> — Employers inside and outside China use HSK scores as
              a hiring filter. Many Chinese companies list &quot;HSK 4 or above&quot; as a requirement for
              foreign candidates.
            </li>
            <li>
              <strong>Self-measurement</strong> — The HSK provides a structured roadmap for your
              Chinese learning. Each level has clear vocabulary targets and skill benchmarks that help
              you track progress.
            </li>
          </ul>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-8">
            <StatCallout value="~700+" label="Testing centers worldwide" />
            <StatCallout value="2 years" label="Certificate validity" />
            <StatCallout value="Monthly" label="Test session frequency" />
          </div>
        </section>

        <section id="levels-overview" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">HSK Levels Overview (1–6)</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            The HSK currently has six levels. Level 1 is beginner — you can introduce yourself and
            handle basic daily phrases. Level 6 is advanced — you can understand and produce spoken
            and written Chinese with near-native fluency. Each level builds on the previous one.
          </p>
          <DataTable
            caption="HSK 1–6 vocabulary and skill overview. Speaking is assessed separately via the HSKK."
            headers={["Level", "Vocabulary", "Listening", "Reading", "Writing"]}
            rows={[
              ["HSK 1", "~150 words", "15 min", "17 min", "No"],
              ["HSK 2", "~300 words", "20 min", "20 min", "No"],
              ["HSK 3", "~600 words", "35 min", "30 min", "15 min (typed)"],
              ["HSK 4", "~1,200 words", "30 min", "40 min", "25 min (typed)"],
              ["HSK 5", "~2,500 words", "30 min", "45 min", "40 min (handwritten)"],
              ["HSK 6", "~5,000 words", "35 min", "50 min", "45 min (handwritten)"],
            ]}
          />
          <p className="text-warm-gray leading-relaxed mt-4">
            Each level also expects you to handle progressively more complex sentence structures and
            topics. HSK 3 is where &quot;survival Chinese&quot; ends and real conversation begins. HSK 4 is
            roughly where university programs set their minimum bar. HSK 5 and 6 target academic and
            professional fluency.
          </p>
          <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-6">
            <p className="text-sm text-charcoal font-medium mb-2">A note about HSK 3.0</p>
            <p className="text-sm text-warm-gray">
              In 2021, CLEC announced a revised HSK framework with 9 levels and an updated vocabulary
              list (known as HSK 3.0). The new system adds three advanced levels and introduces{" "}
              <strong>Chinese characters</strong> as a separate assessment component. As of 2025, the
              original 6-level system is still the standard for most test-takers and applications.
              The transition is gradual, and both systems may exist in parallel for some time. If you
              are planning your studies, focus on the current 6-level system — it is what universities
              and employers still use.
            </p>
          </div>
        </section>

        <section id="exam-structure" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Exam Structure and Rules</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Every HSK exam has three sections:{" "}
            <strong>Listening, Reading, and Writing</strong> (except HSK 1 and 2, which skip
            writing). All sections are taken in one session.
          </p>
          <ul className="space-y-3 text-warm-gray list-disc pl-5 mb-4">
            <li>
              <strong>Listening</strong> — You hear recorded conversations, announcements, or short
              passages and answer multiple-choice questions. Each recording plays once only.
            </li>
            <li>
              <strong>Reading</strong> — You read passages of increasing length and complexity, then
              answer multiple-choice or fill-in-the-blank questions.
            </li>
            <li>
              <strong>Writing</strong> — Starting from HSK 3, you arrange words into sentences. From
              HSK 5, you write short essays by hand (pen on paper). Typed writing is available at
              HSK 3 and 4.
            </li>
          </ul>
          <p className="text-warm-gray leading-relaxed">
            Total exam time ranges from about 35 minutes (HSK 1) to 135 minutes (HSK 6). Scores are
            reported about one month after the test date. Each section is scored out of 100, and you
            need a total of 180 out of 300 to pass. HSK certificates are valid for{" "}
            <strong>two years</strong> from the test date.
          </p>
        </section>

        <CTABox
          headline="Ready to Compare the HSK Levels?"
          description="Each HSK level means different skills, vocabulary, and milestones. See the full breakdown to choose the right goal for your Chinese learning journey."
          buttonText="Compare HSK Levels"
          href="/learn-chinese/hsk-guide/hsk-levels-explained/"
        />
      </ContentPage>
    </>
  );
}
