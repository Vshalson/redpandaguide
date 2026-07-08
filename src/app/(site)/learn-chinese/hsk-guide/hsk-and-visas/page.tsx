import type { Metadata } from "next";
import { ContentPage } from "@/components/sections/content-page";
import { DataTable } from "@/components/ui/data-table";
import { CTABox } from "@/components/ui/cta-box";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/hsk-guide/hsk-and-visas/" },
  title: "HSK and Chinese Visas",
  description: "How HSK connects to Chinese student visas. University admission HSK requirements, X1 vs X2 visa rules, and scholarship score thresholds explained clearly.",
  openGraph: {
    images: [{ url: "/og/learn-chinese/hsk-guide/hsk-and-visas.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "HSK and Chinese Visas",
          description:
            "How HSK connects to Chinese student visas. University admission HSK requirements, X1 vs X2 visa rules, and scholarship score thresholds explained clearly.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/learn-chinese/hsk-guide/hsk-and-visas/`,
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
            { "@type": "ListItem", position: 4, name: "HSK and Visas" },
          ],
        }}
      />
      <ContentPage
        headline="HSK and Visas"
        subheadline="How your HSK level affects study visas, university admissions, and scholarships in China"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learn Chinese", href: "/learn-chinese/" },
          { label: "HSK Guide", href: "/learn-chinese/hsk-guide/" },
          { label: "HSK and Visas" },
        ]}
        tocItems={[
          { label: "Overview", href: "#overview" },
          { label: "HSK for University Study", href: "#hsk-for-university" },
          { label: "Visa Types and HSK", href: "#visa-types" },
          { label: "Scholarships", href: "#scholarships" },
          { label: "Quick Reference", href: "#quick-reference" },
        ]}
      >
        <section id="overview" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Overview</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Many students ask: do I need HSK to get a student visa for China? The short answer is no &mdash; HSK is not a legal requirement for any Chinese visa. But HSK scores often matter a great deal for what comes next: university admission, scholarship eligibility, and residence permit renewal.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            Understanding the difference between visa requirements (set by the immigration authorities) and admission requirements (set by each school) is the first step. This guide breaks down where HSK fits into each part of the process.
          </p>
          <p className="text-warm-gray leading-relaxed">
            The information here is based on current policies as of 2025&ndash;2026. Requirements can vary by school and change over time, so always confirm with your specific institution.
          </p>
        </section>

        <section id="hsk-for-university" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">HSK for University Study</h2>

          <h3 className="font-serif text-xl text-charcoal mb-3 mt-6">Degree Programs</h3>
          <p className="text-warm-gray leading-relaxed mb-4">
            If you are applying to a Chinese university for a bachelor&apos;s, master&apos;s, or PhD program taught in Chinese, you will almost certainly need an HSK certificate. The minimums vary:
          </p>
          <ul className="space-y-3 text-warm-gray list-disc pl-5 mb-6">
            <li>
              <strong>HSK 4</strong> &mdash; the minimum for many humanities and business bachelor&apos;s programs. Some schools accept HSK 4 for science and engineering as well, though they may prefer higher.
            </li>
            <li>
              <strong>HSK 5</strong> &mdash; commonly required for competitive programs, graduate degrees, and Chinese-language medical or law programs.
            </li>
            <li>
              <strong>HSK 6</strong> &mdash; needed for top-tier universities (Peking University, Tsinghua) and for advanced research programs taught in Chinese. Also required for Chinese-taught PhD programs at most institutions.
            </li>
          </ul>

          <h3 className="font-serif text-xl text-charcoal mb-3 mt-6">Language Programs (X2 Visa)</h3>
          <p className="text-warm-gray leading-relaxed mb-4">
            Short-term language courses for international students generally do not require any HSK score to enroll. These programs are designed for beginners and accept students with zero prior Chinese. You only need a valid X2 visa (study up to 180 days) or tourist visa (for very short courses under 30 days, depending on nationality).
          </p>
          <p className="text-warm-gray leading-relaxed">
            That said, if you plan to continue from a language program into a degree program, you will need to take the HSK before applying. Many students use their first year of language study to reach HSK 4 and then transfer into a bachelor&apos;s program.
          </p>
        </section>

        <section id="visa-types" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Visa Types and HSK</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            China issues two main student visa categories. Neither requires an HSK certificate at the visa application stage:
          </p>

          <h3 className="font-serif text-xl text-charcoal mb-3 mt-6">X2 Visa (Short-Term Study)</h3>
          <p className="text-warm-gray leading-relaxed mb-4">
            For study programs of 180 days or fewer. Most language school students use this visa. To get an X2 visa, you need:
          </p>
          <ul className="space-y-3 text-warm-gray list-disc pl-5 mb-6">
            <li>A valid passport</li>
            <li>An admission letter from a Chinese institution</li>
            <li>A JW202 form (Visa Application for Study in China) issued by the school</li>
            <li>No HSK certificate required at any step in the visa process</li>
          </ul>
          <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
            <p className="text-sm text-charcoal font-medium mb-2">Key point</p>
            <p className="text-sm text-warm-gray">
              The school may ask for HSK scores as part of their admission decision &mdash; especially for scholarship programs. But the visa office itself does not check HSK. Your admission letter is what matters for the visa.
            </p>
          </div>

          <h3 className="font-serif text-xl text-charcoal mb-3 mt-6">X1 Visa (Long-Term Study)</h3>
          <p className="text-warm-gray leading-relaxed mb-4">
            For programs longer than 180 days &mdash; typically full degree programs or year-long language courses. The X1 is a single-entry visa that must be converted to a residence permit within 30 days of arrival. Like the X2, there is no HSK requirement for the visa itself. But the university&apos;s admission office almost certainly factored your HSK level into the acceptance decision.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            Once you have your residence permit, it is tied to your student status. If you change programs or your enrollment ends, the residence permit is canceled. HSK does not directly affect the residence permit, though your school may have its own academic progress requirements.
          </p>
        </section>

        <section id="scholarships" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Scholarships</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            This is where HSK scores carry the most weight. Most Chinese government scholarships and university-specific scholarships require a minimum HSK level. Common examples:
          </p>
          <ul className="space-y-3 text-warm-gray list-disc pl-5 mb-6">
            <li>
              <strong>Confucius Institute Scholarship (Hanban Scholarship)</strong> &mdash; Available for language study, bachelor&apos;s, and master&apos;s programs. Requirements typically start at HSK 3 for short-term language study and go up to HSK 5 for degree programs. HSKK (speaking test) scores are also commonly required.
            </li>
            <li>
              <strong>Chinese Government Scholarship (CSC)</strong> &mdash; For degree programs at partner universities. Minimum HSK 4 is common, but competitive applicants often have HSK 5 or higher.
            </li>
            <li>
              <strong>University-Specific Scholarships</strong> &mdash; Many universities offer merit-based scholarships that factor in HSK scores. A higher HSK level can mean a larger award or full tuition coverage.
            </li>
          </ul>
          <p className="text-warm-gray leading-relaxed">
            Scholarship requirements change frequently. Always check the current year&apos;s application guidelines for exact HSK and HSKK thresholds.
          </p>
        </section>

        <section id="quick-reference" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Quick Reference</h2>
          <DataTable
            caption="Typical HSK requirements by study program type. Always confirm with your specific institution."
            headers={["Program Type", "Typical HSK Requirement", "Visa Needed"]}
            rows={[
              [
                "Short-term language course (< 6 months)",
                "None required",
                "X2 or tourist visa",
              ],
              [
                "Long-term language course (> 6 months)",
                "None for enrollment, HSK 3+ for scholarships",
                "X1 &rarr; residence permit",
              ],
              [
                "Bachelor&apos;s degree (Chinese-taught)",
                "HSK 4&ndash;5",
                "X1 &rarr; residence permit",
              ],
              [
                "Master&apos;s / PhD (Chinese-taught)",
                "HSK 5&ndash;6",
                "X1 &rarr; residence permit",
              ],
              [
                "English-taught degree program",
                "None (but HSK useful for daily life)",
                "X1 &rarr; residence permit",
              ],
            ]}
          />
        </section>

        <CTABox
          headline="Need a student visa?"
          description="Understand the difference between X1 and X2 visas &mdash; which one you need depends on how long you plan to study."
          buttonText="Compare X1 vs X2 Visas"
          href="/visa-guide/x1-vs-x2/"
        />
      </ContentPage>
    </>
  );
}
