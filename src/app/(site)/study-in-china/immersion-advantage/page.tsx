import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/study-in-china/immersion-advantage/" },

  title: "The Immersion Advantage of Studying in China",
  description:
    "Living in China forces daily Mandarin practice — ordering food, navigating, making friends. An honest look at real immersion and what it takes to improve.",
  openGraph: {
    images: [{ url: "/og/study-in-china/immersion-advantage.png", width: 1200, height: 630 }],
  },
};

import { JsonLd } from "@/components/json-ld";
import { ContentPage } from "@/components/sections/content-page";
import { StatCallout } from "@/components/ui/stat-callout";
import { PullQuote } from "@/components/ui/pull-quote";
import { CTABox } from "@/components/ui/cta-box";
import { site } from "@/data/site";

const route = "/study-in-china/immersion-advantage/";

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "The Immersion Advantage of Studying in China",
          description:
            "Living and studying in China forces constant Mandarin practice — ordering food, navigating, making friends. Real immersion plus honest balance on what it takes to improve.",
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
            {
              "@type": "ListItem",
              position: 2,
              name: "Study in China",
              item: `${site.url}/study-in-china/`,
            },
            { "@type": "ListItem", position: 3, name: "Immersion Advantage" },
          ],
        }}
      />
      <ContentPage
        headline="The Immersion Advantage"
        subheadline="Why living in China accelerates your learning faster than any classroom at home."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Study in China", href: "/study-in-china/" },
          { label: "Immersion Advantage" },
        ]}
        tocItems={[
          { label: "Why Immersion Works", href: "#why-immersion" },
          { label: "What It Looks Like", href: "#what-it-looks-like" },
          { label: "The Honest Balance", href: "#honest-balance" },
          { label: "Real Progress Comes from Both", href: "#real-progress" },
        ]}
      >
        <section id="why-immersion" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Why Immersion Works</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            A classroom gives you four hours of Mandarin a week. Living in China gives you the other 164. Every sign, every menu, every overheard conversation on the subway becomes input. Your brain has no choice but to start parsing the language — it is survival, not study.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            Tones are the clearest example. In a classroom you drill tones in a quiet room with a patient teacher. In China you say the wrong tone for a waiter, get the wrong food, and never forget the correct tone again. Mistakes carry immediate consequences, and that is what makes them stick.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Cultural context matters just as much. You learn why some phrases are used with elders and different ones with friends. You learn that &ldquo;mai dan&rdquo; is the right way to ask for the bill at a family restaurant but feels too casual at a formal business dinner. These layers only reveal themselves when you live inside the culture.
          </p>
        </section>

        <PullQuote
          quote="Tones are hard in a classroom. In China, you say the wrong tone, get the wrong food, and never forget again."
          source="Red Panda Guide"
        />

        <section id="what-it-looks-like" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">What Immersion Looks Like Day to Day</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Immersion is not magical. It is ordinary tasks that force you to use Mandarin:
          </p>
          <ul className="list-disc list-inside text-warm-gray leading-relaxed mb-4 space-y-2">
            <li>Ordering breakfast from a street cart vendor who does not speak English.</li>
            <li>Telling a taxi driver which gate of the university you need.</li>
            <li>Reading the washing machine settings in your dorm laundry room.</li>
            <li>Negotiating a price for vegetables at the wet market.</li>
            <li>Making small talk with the security guard at your building entrance.</li>
            <li>Texting a classmate to ask what homework was assigned.</li>
          </ul>
          <p className="text-warm-gray leading-relaxed mb-4">
            Each of these is low-stakes but high-repetition. You do them every day, and every day you get a little faster, a little more natural. Over a semester these micro-interactions add up to more speaking practice than years of weekend classes.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Many students also find language partners — Chinese friends who want to practice English and are happy to trade conversation time. A coffee shop meetup twice a week where you speak Mandarin for 30 minutes and English for 30 minutes is one of the best free learning tools available.
          </p>
        </section>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 my-8">
          <StatCallout value="24/7" label="Input in real contexts" />
          <StatCallout value="164+" label="Hours outside class per week" />
          <StatCallout value="Free" label="Language partners everywhere" />
        </div>

        <section id="honest-balance" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">The Honest Balance</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Immersion helps, but it is not magic. Living in China does not automatically make you fluent. You still need to study. You still need to drill vocabulary, practice writing characters, and work through grammar textbooks. Immersion makes everything you study stick better and faster, but it does not replace structured learning.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            There is also a real risk: the expat bubble. It is easy to find English-speaking friends, go to English-friendly restaurants, and live inside a international student community where you barely need Mandarin. Students who spend most of their time with other English speakers improve much more slowly than those who push themselves into local spaces.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            The honest truth: immersion gives you the best possible environment for learning Mandarin, but you still have to do the work. The advantage is that every hour of study is reinforced by hundreds of real-world encounters with the language. You learn faster, remember longer, and understand the culture behind the words.
          </p>
        </section>

        <section id="real-progress" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Real Progress Comes from Both</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            The best approach combines both worlds. Study hard in class, then go practice in the real world. Let your mistakes in the market teach you what your textbook tried to explain. Let your language partner help you understand the slang your teacher never taught you.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Students who commit to using Mandarin outside class every day see dramatically faster progress than those who treat immersion as a passive experience. The language is not going to absorb into your brain through osmosis — you have to use it, make mistakes, and try again.
          </p>
        </section>

        <CTABox
          headline="Want to Know What a Real Week Looks Like?"
          description="From 8am class to evening language exchange — see a typical student week in China and how immersion fits into daily life."
          buttonText="See the Budget Guide"
          href="/study-in-china/budget-guide/"
        />
      </ContentPage>
    </>
  );
}
