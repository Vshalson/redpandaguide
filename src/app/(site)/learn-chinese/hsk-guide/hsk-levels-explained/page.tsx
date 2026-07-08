import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/hsk-guide/hsk-levels-explained/" },

  title: "HSK Levels Explained",
  description:
    "Complete guide to HSK levels 1-6: vocabulary size, real-world abilities, and study time estimates for each level. Also covers HSK 3.0 changes and exam format.",
  openGraph: {
    images: [
      { url: "/og/learn-chinese/hsk-guide/hsk-levels-explained.png", width: 1200, height: 630 },
    ],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { JsonLd } from "@/components/json-ld";
import { DataTable } from "@/components/ui/data-table";
import { CTABox } from "@/components/ui/cta-box";
import { site } from "@/data/site";

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "HSK Levels Explained",
          description:
            "Complete guide to HSK levels 1-6: vocabulary size, real-world abilities, and study time estimates. Covers HSK 3.0 changes and exam format.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/learn-chinese/hsk-guide/hsk-levels-explained/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${site.url}/`,
            },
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
            {
              "@type": "ListItem",
              position: 4,
              name: "HSK Levels Explained",
            },
          ],
        }}
      />
      <ContentPage
        headline="HSK Levels Explained"
        subheadline="What each level means in real-world terms."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learn Chinese", href: "/learn-chinese/" },
          { label: "HSK Guide", href: "/learn-chinese/hsk-guide/" },
          { label: "HSK Levels" },
        ]}
        tocItems={[
          { label: "Quick Overview", href: "#overview" },
          { label: "HSK 1", href: "#hsk1" },
          { label: "HSK 2", href: "#hsk2" },
          { label: "HSK 3", href: "#hsk3" },
          { label: "HSK 4", href: "#hsk4" },
          { label: "HSK 5", href: "#hsk5" },
          { label: "HSK 6", href: "#hsk6" },
          { label: "HSK 3.0 Update", href: "#hsk30" },
          { label: "Exam Format", href: "#exam-format" },
        ]}
      >
        <section id="overview" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Quick Overview
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            The Hanyu Shuiping Kaoshi (HSK) is China&apos;s official standardized
            test for Mandarin Chinese proficiency. It is used by universities
            for admission, by employers for hiring, and by learners like you to
            set clear milestones.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            The HSK has six levels. Level 1 is for beginners who can use basic
            phrases. Level 6 is for near-fluent speakers who can read Chinese
            newspapers and discuss complex topics. Below is a summary of all six
            levels side by side.
          </p>
          <DataTable
            caption="Study hours are estimates. Actual time depends on your native language, study habits, and environment."
            headers={["Level", "Approx. Vocabulary", "What You Can Do", "Typical Study Hours"]}
            rows={[
              [
                "HSK 1",
                "~150 words",
                "Basic greetings, introductions, simple phrases",
                "~40 hours (estimate)",
              ],
              [
                "HSK 2",
                "~300 words",
                "Simple daily conversations about familiar topics",
                "~80 hours (estimate)",
              ],
              [
                "HSK 3",
                "~600 words",
                "Basic travel, social situations, express opinions",
                "~150 hours (estimate)",
              ],
              [
                "HSK 4",
                "~1,200 words",
                "Converse on a wide range of topics, discuss work and study",
                "~300 hours (estimate)",
              ],
              [
                "HSK 5",
                "~2,500 words",
                "Read newspapers, watch TV, give structured presentations",
                "~500 hours (estimate)",
              ],
              [
                "HSK 6",
                "~5,000 words",
                "Near-fluent comprehension, understand most media, express complex ideas",
                "~900 hours (estimate)",
              ],
            ]}
          />
        </section>

        <section id="hsk1" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            HSK 1 — Absolute Beginner
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            HSK 1 is the starting line. You learn about 150 common Chinese words
            and the most basic grammar patterns. At this level you can greet
            people, introduce yourself, say where you are from, and handle
            numbers and dates.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            Many learners complete HSK 1 in about 40 hours of study spread over
            a few weeks. You will know the four tones in theory but probably
            still mix them up in conversation — that is normal. The test covers
            only listening and reading. No writing required.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Realistically, HSK 1 alone is not enough for a trip to China. But it
            gives you confidence and a foundation to build on. It proves you are
            serious about learning Chinese.
          </p>
        </section>

        <section id="hsk2" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            HSK 2 — Simple Daily Life
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            With about 300 words, HSK 2 lets you handle basic daily life
            situations. You can describe your daily routine, talk about the
            weather, ask for food at a restaurant, and make simple purchases.
            Grammar remains simple — mostly subject-verb-object with basic
            time words.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            HSK 2 typically takes 80 hours of study. At this point tones and
            pronunciation should be getting more natural. You can probably
            understand slow, clear speech on familiar topics. The test is still
            listening and reading only.
          </p>
          <p className="text-warm-gray leading-relaxed">
            HSK 2 is where the language starts feeling usable. You will not
            follow a TV show yet, but you can survive basic errands and simple
            conversations without switching to English.
          </p>
        </section>

        <section id="hsk3" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            HSK 3 — Functional Independence
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            HSK 3 is a major milestone. With roughly 600 words, you can handle
            travel situations, social interactions, and work — not fluently, but
            effectively. You can express opinions, make requests, describe
            experiences, and navigate most everyday situations.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            Grammar becomes richer. You learn result complements, basic
            directional complements, the <em>le</em> particle more thoroughly,
            and comparative structures. At around 150 hours of study, HSK 3 is
            often the first level that feels genuinely useful for living in
            China.
          </p>
          <p className="text-warm-gray leading-relaxed">
            The test adds a writing section at HSK 3, but it is basic — you type
            or write sentences using given words. It is more about demonstrating
            you can produce Chinese, not just recognize it.
          </p>
        </section>

        <section id="hsk4" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            HSK 4 — Confident Conversation
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            HSK 4 represents roughly 1,200 words. This is the level many
            Chinese universities require for admission to degree programs taught
            in Chinese. At HSK 4 you can converse fairly fluently on a wide
            range of topics — work, study, travel, shopping, current events.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            You understand most of what people say in daily conversation, though
            you may still struggle with fast speakers or heavy accents. Reading
            becomes practical: you can read short news articles, simple
            instructions, and most signs. Writing involves composing short
            paragraphs.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Expect around 300 hours of study to reach HSK 4. This is a solid
            target for most serious learners. Many study-abroad programs and
            internships require at least HSK 4 proficiency.
          </p>
        </section>

        <section id="hsk5" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            HSK 5 — Media-Ready
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            With about 2,500 words, HSK 5 opens up Chinese media. You can read
            newspapers and magazines, watch TV shows and movies (with some
            effort), and give structured presentations. Your vocabulary covers
            abstract topics, not just daily life.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            Many government scholarships and top-tier university programs
            require HSK 5. It demonstrates you can function in a professional or
            academic Chinese environment. Writing becomes more demanding — you
            write longer passages and summaries.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Reaching HSK 5 takes serious commitment — roughly 500 hours of
            study over a year or more. At this level most learners have lived or
            studied in China for an extended period. Your accent has likely
            settled into something locals can understand without strain.
          </p>
        </section>

        <section id="hsk6" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            HSK 6 — Near-Fluent
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            HSK 6 is the highest level of the old HSK system, requiring roughly
            5,000 words. At this level you can understand most spoken and
            written Chinese with ease. You can read Chinese literature, follow
            academic lectures, express complex ideas, and hold nuanced
            discussions on abstract topics.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            HSK 6 is often required for Chinese language majors or for
            professionals who need to work in Chinese at a high level. The
            reading section includes long passages similar to what you would
            find in Chinese newspapers or academic journals.
          </p>
          <p className="text-warm-gray leading-relaxed">
            It takes most learners around 900 hours of dedicated study to reach
            HSK 6. This usually means multiple years of consistent effort,
            ideally combined with living in a Chinese-speaking environment.
            Even at this level, native-like fluency takes more time — HSK 6 is
            excellent but does not mean perfect Chinese.
          </p>
        </section>

        <section id="hsk30" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            HSK 3.0 — What Changed in 2022
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            In 2021 China released a revised HSK standard (often called &ldquo;HSK
            3.0&rdquo;) that restructured the test into three bands with nine levels
            total. The new system adds three new levels at the top:
          </p>
          <ul className="space-y-2 text-warm-gray list-disc pl-5 mb-4">
            <li>
              <strong>Beginner band:</strong> Levels 1-3 (roughly corresponds to
              old HSK 1-2)
            </li>
            <li>
              <strong>Intermediate band:</strong> Levels 4-6 (roughly
              corresponds to old HSK 3-4)
            </li>
            <li>
              <strong>Advanced band:</strong> Levels 7-9 (new — covers material
              beyond old HSK 6)
            </li>
          </ul>
          <p className="text-warm-gray leading-relaxed">
            The exact vocabulary counts for the new levels have been revised
            multiple times since the initial announcement. As of 2024-2025, the
            old HSK 1-6 system is still the test most learners encounter in
            practice. If you are preparing for the HSK now, check with your test
            center which version they administer. Most centers still run the
            traditional 1-6 format while transitioning.
          </p>
        </section>

        <section id="exam-format" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Exam Format
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            All HSK levels test two core skills: listening and reading. Starting
            from HSK 3, a writing section is added.
          </p>
          <DataTable
            caption="HSK exam structure summary. Times are approximate."
            headers={["Level", "Listening", "Reading", "Writing", "Total Time"]}
            rows={[
              ["HSK 1", "20 questions, ~15 min", "20 questions, ~15 min", "None", "~40 min"],
              ["HSK 2", "35 questions, ~25 min", "25 questions, ~22 min", "None", "~55 min"],
              ["HSK 3", "40 questions, ~35 min", "30 questions, ~25 min", "10 questions, ~15 min", "~90 min"],
              ["HSK 4", "45 questions, ~35 min", "40 questions, ~35 min", "15 questions, ~25 min", "~105 min"],
              ["HSK 5", "45 questions, ~35 min", "45 questions, ~40 min", "10 questions, ~40 min", "~125 min"],
              ["HSK 6", "50 questions, ~35 min", "50 questions, ~50 min", "1 essay, ~45 min", "~140 min"],
            ]}
          />
          <p className="text-warm-gray leading-relaxed mt-6">
            The listening section plays each recording twice at all levels.
            Reading passages get longer and more complex as you advance. Writing
            at HSK 3-5 involves arranging words into sentences and composing
            short passages. At HSK 6, writing is a single essay summarizing a
            reading passage.
          </p>
          <p className="text-warm-gray leading-relaxed mt-4">
            The test is available in paper-based and computer-based formats.
            Scoring is out of 300 total points (100 per section). A passing
            score is 180 (60%).
          </p>
        </section>

        <CTABox
          headline="Ready to Start?"
          description="Now that you know what each level means, learn how to prepare effectively and set a study plan that works."
          buttonText="How to Prepare"
          href="/learn-chinese/hsk-guide/how-to-prepare/"
        />
      </ContentPage>
    </>
  );
}
