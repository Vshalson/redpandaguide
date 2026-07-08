import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/cover-letter/" },
  
  title: "Cover Letter Guide for China Visa",
  description: "A complete visa cover letter template with section annotations explaining what to write, plus common mistakes to avoid during the visa application process.",
  openGraph: {
    images: [{ url: "/og/visa-guide/cover-letter.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { CTABox } from "@/components/ui/cta-box";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";

export default function Page() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Cover Letter Guide for China Visa",
        description: "A complete visa cover letter template with section-by-section annotations and common mistakes to avoid.",
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/cover-letter/`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
          { "@type": "ListItem", position: 3, name: "Cover Letter" },
        ],
      }} />
    <ContentPage
      headline="Cover Letter Guide"
      subheadline="A complete template with annotations for each section."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "Cover Letter" }]}
      tocItems={[
        { label: "Why It Matters", href: "#why" },
        { label: "Template", href: "#template" },
        { label: "Section by Section", href: "#sections" },
        { label: "Common Mistakes", href: "#mistakes" },
      ]}
    >
      <section id="why" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Why the Cover Letter Matters</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The cover letter is not always required, but it is one of the most powerful documents in your application. A good cover letter can tip a borderline case into approval. A bad one can raise red flags.
        </p>
        <p className="text-warm-gray leading-relaxed">
          Think of it as a conversation with the visa officer. You are explaining who you are, why you want to study in China, how you will pay for it, and — crucially — why you will leave when your studies end.
        </p>
      </section>

      <section id="template" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Template</h2>
        <div className="rounded-lg bg-cream border border-stone p-6 font-mono text-sm text-charcoal leading-relaxed whitespace-pre-wrap">
{`[Your Name]
[Your Address]
[City, Country, Postal Code]
[Email] | [Phone]
[Date]

To the Visa Officer,

I am writing to apply for an X2 student visa to study Mandarin Chinese
at [School Name] in [City], China, from [Start Date] to [End Date].

WHY I WANT TO STUDY IN CHINA
I have been learning Mandarin for [X months/years] and reached a point
where classroom study in my home country is no longer sufficient.
Living in China will immerse me in the language and allow me to
progress from [current level] to [target level] through daily
interaction and formal instruction.

I chose [School Name] because [specific reason: teaching method,
reputation, location, recommendation]. I am particularly interested
in [specific aspect of the program].

HOW I WILL PAY
I have [savings / scholarship / sponsor] to cover my tuition and
living expenses. Enclosed are my bank statements showing a balance
of [amount], which exceeds the recommended minimum for my stay.

[If sponsored: My [relationship], [Name], has agreed to sponsor me.
Their bank statement and sponsorship letter are enclosed.]

WHY I WILL RETURN HOME
After completing my course, I plan to return to [Home Country] to
[specific plan: resume work, apply to university, use Chinese skills
in career]. My [job / family / property / university place] is in
[Home City], and I have strong ties that ensure my return.

Thank you for considering my application. I am happy to provide any
additional information if needed.

Sincerely,
[Your Signature]
[Your Name]`}
        </div>
      </section>

      <section id="sections" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Section by Section</h2>

        <h3 className="font-medium text-charcoal mb-2 mt-6">Opening</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          Be direct. State your name, the visa type, the school, the city, and the dates. Officers process hundreds of applications — clarity saves their time and earns goodwill.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">Why China</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          Show genuine motivation. "I want to learn Chinese" is weak. "I have self-studied for a year, can hold basic conversations, and need immersion to break through the intermediate plateau" is strong.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">Why This School</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          Specificity signals research. "I chose Sun Yat-sen University because their 4-week intensive program has small class sizes and a focus on spoken Mandarin" beats "It is a good school."
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">Financial Proof</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          Reference your enclosed documents. Do not apologize for your financial situation — just state the facts.
        </p>

        <h3 className="font-medium text-charcoal mb-2 mt-6">Return Intent</h3>
        <p className="text-warm-gray leading-relaxed mb-4">
          This is the most important section. Visa officers worry about overstays. You must convince them you will leave. Ties to home country are key:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>A job waiting for you</li>
          <li>University admission for next semester</li>
          <li>Family responsibilities</li>
          <li>Property or business ownership</li>
          <li>A clear career plan that requires returning</li>
        </ul>
      </section>

      <section id="mistakes" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Common Mistakes</h2>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>Too long:</strong> One page is ideal. Two pages maximum. Officers do not read essays.</li>
          <li><strong>Vague language:</strong> "I love Chinese culture" means nothing. Be specific.</li>
          <li><strong>Typos and grammar errors:</strong> Proofread twice. Ask a native speaker to review.</li>
          <li><strong>No return plan:</strong> If you do not explain why you will leave, the officer assumes you will not.</li>
          <li><strong>Copy-paste:</strong> Generic templates are obvious. Customize every sentence.</li>
          <li><strong>Over-explaining:</strong> Stick to facts. Emotional appeals do not work.</li>
        </ul>
      </section>

      <CTABox
        headline="Want feedback on your cover letter?"
        description="Send us a draft and we will review it for red flags and suggest improvements."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
    </>
  );
}
