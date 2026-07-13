import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/what-i-wish-i-knew-x2-visa/" },

  title: "What I Wish I Knew Before Applying for My X2 Visa",
  description:
    "The small application details that nearly cost me my semester abroad in China. How to avoid costly common mistakes when applying for your X2 student visa.",
  openGraph: {
    images: [
      {
        url: "/images/blog/what-i-wish-i-knew-x2-visa-og.webp",
        width: 1200,
        height: 630,
        alt: "X2 visa application documents on a desk",
      },
    ],
  },
};

import { JsonLd } from "@/components/json-ld";
import { ContentPage } from "@/components/sections/content-page";
import { PullQuote } from "@/components/ui/pull-quote";
import { AuthorByline } from "@/components/ui/author-byline";
import { CTABox } from "@/components/ui/cta-box";
import { DataTable } from "@/components/ui/data-table";

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "What I Wish I Knew Before Applying for My X2 Visa",
          image:
            "https://redpandaguide.com/images/blog/what-i-wish-i-knew-x2-visa-og.webp",
          description:
            "The small details that nearly cost me my semester — and how to avoid them when applying for a China student visa.",
          author: {
            "@type": "Person",
            name: "Ryan Holt",
          },
          datePublished: "2026-07-06",
          publisher: {
            "@type": "Organization",
            name: "Red Panda Guide",
          },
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
              item: "https://redpandaguide.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Blog",
              item: "https://redpandaguide.com/blog/",
            },
            { "@type": "ListItem", position: 3, name: "X2 Visa Story" },
          ],
        }}
      />
      <ContentPage
        headline="What I Wish I Knew Before Applying for My X2 Visa"
        subheadline="Mistakes, surprises, and lessons from my first visa application."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog/" },
          { label: "X2 Visa Story" },
        ]}
        tocItems={[
          { label: "The Photo", href: "#photo" },
          { label: "The Bank Statement", href: "#bank" },
          { label: "The School Deposit", href: "#deposit" },
          { label: "The Appointment", href: "#appointment" },
          { label: "What I Would Do Differently", href: "#different" },
        ]}
      >
        <figure className="mb-10 rounded-lg overflow-hidden bg-stone/20">
          <Image
            src="/images/blog/what-i-wish-i-knew-x2-visa.webp"
            alt="X2 visa application documents and passport photo requirements"
            width={800}
            height={450}
            className="w-full h-auto"
            priority
            sizes="(max-width: 768px) 100vw, 800px"
          />
          <figcaption className="text-xs text-pale-ash px-4 py-2 text-center">
            The visa paperwork that looked simple until it was not.
          </figcaption>
        </figure>

        <AuthorByline
          name="Ryan Holt"
          role="Mandarin student in Guangzhou since March 2024"
          initials="RH"
          date="July 6, 2026"
        />

        <section id="intro" className="mb-12">
          <p className="text-warm-gray leading-relaxed mb-4">
            I applied for my X2 visa in London in March 2024. I thought I was
            prepared. I had checked the website three times, organized my
            documents in a plastic wallet, and arrived 20 minutes early. I still
            made mistakes. Here is everything I wish someone had told me.
          </p>
        </section>

        <section id="photo" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            1. The Photo Size Is Not Optional
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            I brought a UK passport photo — 35mm x 45mm, perfectly standard. The
            officer looked at it, shook her head, and pointed to a sign: 33mm x
            48mm. I had to leave, find a photo shop in South Kensington, and pay
            £15 for four photos that were literally 2mm different.
          </p>
          <PullQuote quote="Two millimeters cost me an hour, £15, and a lot of dignity. Check the exact spec for your country." />
          <p className="text-warm-gray leading-relaxed">
            The spec is 33mm x 48mm with a white background. Not 35x45. Not 2x2
            inches. If your local photo shop does not know the Chinese visa
            size, find one in Chinatown or use an online service that
            specifically advertises Chinese visa photos.
          </p>
        </section>

        <section id="bank" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            2. The Bank Statement Timing Matters
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            I had £4,200 in my account — well above the minimum. But I had
            transferred £3,000 in two days before the application. The officer
            asked why my balance had jumped. I mumbled something about "savings
            from another account." She accepted it, but I saw her note it down.
          </p>
          <p className="text-warm-gray leading-relaxed">
            If you need to move money, do it at least a month before applying.
            Officers prefer to see stability. A gradually growing balance looks
            better than a sudden lump sum, even if the total is the same.
          </p>
        </section>

        <section id="deposit" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            3. The School Deposit Is a Negotiation
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            My school asked for $400 upfront to issue the admission letter. I
            paid it without asking questions. Later I learned that some schools
            refund this if your visa is rejected — mine did not. I got lucky,
            but others have lost deposits because they assumed refunds were
            automatic.
          </p>
          <DataTable
            headers={["Question to ask", "Why it matters"]}
            rows={[
              [
                "Is the deposit refundable if my visa is rejected?",
                "Some schools keep it; some refund minus admin fee",
              ],
              [
                "How long do documents take to issue?",
                "Some schools batch-process; yours may wait weeks",
              ],
              [
                "What happens if I need to defer?",
                "COVID-era flexibility is gone; deferrals may cost extra",
              ],
            ]}
          />
        </section>

        <section id="appointment" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            4. The Appointment Is Not an Interview
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            I was nervous. I wore a shirt and tie. I rehearsed answers. In
            reality, the officer asked three questions: "Why China?" "Who pays?"
            "How long?" I gave one-sentence answers and that was it. The whole
            interaction lasted four minutes.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Dress neatly but do not overthink it. Be polite, brief, and
            consistent with your application form. If your documents are in
            order, the appointment is just a formality.
          </p>
        </section>

        <section id="different" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            What I Would Do Differently
          </h2>
          <ul className="space-y-3 text-warm-gray list-disc pl-5">
            <li>Start the process 3 months before my course, not 6 weeks</li>
            <li>Ask the school about refund policy in writing before paying</li>
            <li>Get the right photo size the first time</li>
            <li>Keep my bank balance stable for 2 months before applying</li>
            <li>
              Bring exact cash — the London center did not accept cards that day
            </li>
            <li>Photocopy everything twice, not once</li>
          </ul>
        </section>

        <CTABox
          headline="Applying for your first X2 visa?"
          description="We have helped dozens of students avoid these mistakes. Tell us your situation and we will build you a custom checklist."
          buttonText="Get Matched"
          href="/get-matched/"
        />
      </ContentPage>
    </>
  );
}
