import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/hsk-4-eight-months/" },
  
  title: "How I Passed HSK 4 in 8 Months",
  description: "The study schedule, resources, and daily habits that helped me pass HSK 4 in eight months, plus the approaches I tried that wasted my time and energy.",
  openGraph: {
    images: [{ url: "/og/blog/hsk-4-eight-months.png", width: 1200, height: 630 }],
  },
};

import { JsonLd } from "@/components/json-ld";
import { ContentPage } from "@/components/sections/content-page";
import { PullQuote } from "@/components/ui/pull-quote";
import { AuthorByline } from "@/components/ui/author-byline";
import { CTABox } from "@/components/ui/cta-box";
import { StatCallout } from "@/components/ui/stat-callout";
import { DataTable } from "@/components/ui/data-table";

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "How I Passed HSK 4 in 8 Months",
          description:
            "The study schedule, resources, and habits that worked — and the ones that didn't — for passing HSK 4 in under a year.",
          author: { "@type": "Person", name: "Ryan Holt" },
          datePublished: "2026-01-10",
          publisher: { "@type": "Organization", name: "Red Panda Guide" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://redpandaguide.com/" },
            { "@type": "ListItem", position: 2, name: "Blog", item: "https://redpandaguide.com/blog/" },
            { "@type": "ListItem", position: 3, name: "HSK 4 Story" },
          ],
        }}
      />
      <ContentPage
      headline="How I Passed HSK 4 in 8 Months"
      subheadline="No genius required. Just consistency, immersion, and a few unconventional tactics."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "HSK 4 Story" }]}
      tocItems={[
        { label: "Starting Point", href: "#start" },
        { label: "My Routine", href: "#routine" },
        { label: "What Actually Worked", href: "#worked" },
        { label: "What Did Not Work", href: "#failed" },
        { label: "The Exam Day", href: "#exam" },
        { label: "My Advice", href: "#advice" },
      ]}
    >
      <AuthorByline name="Ryan Holt" role="Mandarin student in Guangzhou since March 2024" initials="RH" />

      <section id="start" className="mb-12">
        <p className="text-warm-gray leading-relaxed mb-4">
          When I landed in China in March 2024, I knew about 200 words and could barely order food. Eight months later, I passed HSK 4 with a score of 287/300. I am not naturally gifted at languages — I failed French in high school. Here is exactly what I did.
        </p>
        <StatCallout value="287/300" label="My HSK 4 score after 8 months" />
      </section>

      <section id="routine" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">My Daily Routine</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          I treated Chinese like a part-time job. Not because I am disciplined — because I paid for classes and hated wasting money.
        </p>
        <DataTable
          caption="A typical weekday, Monday–Friday"
          headers={["Time", "Activity", "Duration"]}
          rows={[
            ["7:00 AM", "Anki flashcards (new + review)", "30 min"],
            ["9:00 AM", "Group class at school", "2 hours"],
            ["12:00 PM", "Lunch + conversation practice with locals", "1 hour"],
            ["3:00 PM", "Self-study: textbook + workbook", "1.5 hours"],
            ["5:00 PM", "Walk / metro commute: listen to Chinese podcasts", "45 min"],
            ["8:00 PM", "Tutoring session (1-on-1)", "1 hour"],
            ["9:30 PM", "Watch Chinese TV with subtitles", "1 hour"],
          ]}
        />
        <p className="text-warm-gray leading-relaxed mt-4">
          Weekends were lighter — mostly review, conversation practice at markets, and watching shows. I took one full day off every two weeks to avoid burnout.
        </p>
      </section>

      <section id="worked" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">What Actually Worked</h2>

        <h3 className="font-medium text-charcoal mb-2 mt-6">1. Anki Every Single Day</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          I used Anki with a pre-made HSK deck. The key was consistency — 30 minutes every morning, no exceptions. By month 6, I had seen every HSK 4 word at least five times. Spaced repetition is boring but brutally effective.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">2. Speaking From Week One</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          I forced myself to order food, ask for directions, and chat with taxi drivers in Chinese from day one. My first attempts were humiliating. By month 3, I could handle daily transactions without anxiety. By month 6, I was having real conversations.
        </p>
        <PullQuote
          quote="You do not need to be good to start speaking. You need to start speaking to get good."
        />

        <h3 className="font-medium text-charcoal mb-2 mt-6">3. A Private Tutor for Grammar</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          Group classes gave me structure and accountability. But my 1-on-1 tutor was where grammar finally clicked. We met twice a week and focused entirely on my weak points — measure words, result complements, and the maddening world of 了.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">4. Living With Zero English</h3>
        <p className="text-warm-gray leading-relaxed">
          I chose Foshan partly because almost no one speaks English there. I could not fall back on English when I was tired or frustrated. This was painful for the first two months, then transformative.
        </p>
      </section>

      <section id="failed" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">What Did Not Work</h2>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Duolingo:</strong> Fun but too slow. After 3 months I knew colors and animals, not how to order breakfast.</li>
          <li><strong>Only studying:</strong> Weeks where I prioritized textbooks over conversation saw my listening skills actually regress.</li>
          <li><strong>Perfectionism:</strong> Waiting until I "knew" a word before using it. The words I used imperfectly stuck; the ones I studied in silence did not.</li>
          <li><strong>Chinese friends who speak English:</strong> Every conversation defaulted to English. I had to deliberately seek out people who did not speak it.</li>
        </ul>
      </section>

      <section id="exam" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">The Exam Day</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          I took HSK 4 at Sun Yat-sen University in Guangzhou. The test is 100 minutes: listening, reading, and writing. I finished with 10 minutes to spare and felt confident — except for the writing section, where I second-guessed every character stroke.
        </p>
        <p className="text-warm-gray leading-relaxed">
          Results came in 10 days. Listening: 98/100. Reading: 95/100. Writing: 94/100. Total: 287/300. I screamed in my apartment. My neighbors probably think I am unhinged.
        </p>
      </section>

      <section id="advice" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">My Advice for You</h2>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li>Do not aim for HSK 4 in 8 months unless you can study 3+ hours daily. It is possible but intense.</li>
          <li>Start speaking immediately. Embrace sounding stupid.</li>
          <li>Find a tutor early, not as a last resort before the exam.</li>
          <li>Use Anki. Boring beats clever every time.</li>
          <li>Immerse if you can. Living in China accelerated my learning by 2–3x compared to my friends studying online.</li>
        </ul>
      </section>

      <CTABox
        headline="Want to pass HSK 4?"
        description="We can match you with schools and tutors that specialize in HSK preparation. Tell us your timeline and current level."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
    </>
  );
}
