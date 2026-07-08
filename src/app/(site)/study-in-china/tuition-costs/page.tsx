import type { Metadata } from "next";
import { ContentPage } from "@/components/sections/content-page";
import { JsonLd } from "@/components/json-ld";
import { DataTable } from "@/components/ui/data-table";
import { StatCallout } from "@/components/ui/stat-callout";
import { CTABox } from "@/components/ui/cta-box";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/study-in-china/tuition-costs/" },
  title: "Tuition Costs for Studying in China",
  description: "Compare tuition fees for language programs and university degrees across China. Estimate ranges for every option, scholarship paths, and what affects the price.",
  openGraph: {
    images: [{ url: "/og/study-in-china/tuition-costs.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Tuition Costs for Studying in China",
          description:
            "Compare tuition fees for language programs and university degrees across China. Estimate ranges for every option, scholarship paths, and what affects the price.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/study-in-china/tuition-costs/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Study in China", item: `${site.url}/study-in-china/` },
            { "@type": "ListItem", position: 3, name: "Tuition Costs" },
          ],
        }}
      />
      <ContentPage
        headline="Tuition Costs for Studying in China"
        subheadline="What language schools and universities actually charge."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Study in China", href: "/study-in-china/" },
          { label: "Tuition Costs" },
        ]}
        tocItems={[
          { label: "Tuition Overview", href: "#overview" },
          { label: "Tuition by Program Type", href: "#tuition-table" },
          { label: "What Affects Tuition", href: "#what-affects-cost" },
          { label: "Scholarships", href: "#scholarships" },
          { label: "Bottom Line", href: "#bottom" },
        ]}
      >
        <section id="overview" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Tuition Overview</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Tuition for studying Chinese in China varies widely depending on the type of school, the city, and whether you choose a university program or a private language school. The good news: studying in China is significantly cheaper than equivalent programs in the US, UK, or Australia.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            Most international students pay between <strong className="text-charcoal">¥8,000 and ¥60,000</strong> per year (estimate) depending on their program. That figure can drop to zero with a scholarship or rise significantly at elite private schools in first-tier cities.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Below is a breakdown of typical tuition ranges. All amounts are estimates based on publicly advertised fees and student reports from 2024–2025. Always check the school&apos;s official website for current pricing.
          </p>
        </section>

        <section id="tuition-table" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Tuition by Program Type</h2>
          <DataTable
            caption="Tuition ranges are estimates based on 2024–2025 data. Actual fees depend on institution, city, and program."
            headers={["Program Type", "Duration", "Typical Tuition Range (¥)"]}
            rows={[
              ["University language program", "1 semester", "¥8,000–¥25,000 (estimate)"],
              ["University language program", "1 year", "¥15,000–¥48,000 (estimate)"],
              ["Private language school", "Per course / per month", "¥3,000–¥15,000 (estimate)"],
              ["University degree (undergraduate)", "1 year", "¥20,000–¥50,000 (estimate)"],
              ["University degree (postgraduate)", "1 year", "¥25,000–¥60,000 (estimate)"],
            ]}
          />
          <StatCallout
            value="¥8,000–¥25,000"
            label="Typical semester tuition at a Chinese university (estimate)"
          />
        </section>

        <section id="what-affects-cost" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">What Affects Tuition</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Not all programs cost the same. Here are the main factors that push tuition up or down.
          </p>
          <h3 className="font-serif text-xl text-charcoal mb-3 mt-6">City Tier</h3>
          <p className="text-warm-gray leading-relaxed mb-4">
            First-tier cities like <strong className="text-charcoal">Beijing, Shanghai, and Shenzhen</strong> have higher tuition across the board. A semester at a top Beijing university might cost ¥15,000–¥25,000 (estimate). The same program at a university in <strong className="text-charcoal">Chengdu, Xi&apos;an, or Kunming</strong> could be ¥8,000–¥15,000 (estimate). Smaller cities like Guilin or Zhengzhou can be even cheaper.
          </p>
          <h3 className="font-serif text-xl text-charcoal mb-3 mt-6">University Prestige</h3>
          <p className="text-warm-gray leading-relaxed mb-4">
            Elite universities — Peking University, Tsinghua, Fudan, Shanghai Jiao Tong — charge premium tuition for their language programs. You pay for the brand, the campus, and the reputation. Mid-tier universities and normal public universities offer identical HSK preparation at roughly half the price.
          </p>
          <h3 className="font-serif text-xl text-charcoal mb-3 mt-6">Program Type</h3>
          <p className="text-warm-gray leading-relaxed mb-4">
            A <strong className="text-charcoal">university language program</strong> is usually the most affordable structured option: ¥8,000–¥25,000 per semester (estimate). Private language schools charge more per contact hour but offer flexible scheduling. A <strong className="text-charcoal">degree program</strong> (undergraduate or postgraduate) costs more per year but qualifies you for more scholarship types.
          </p>
          <h3 className="font-serif text-xl text-charcoal mb-3 mt-6">Scholarship Availability</h3>
          <p className="text-warm-gray leading-relaxed mb-4">
            Tuition is just the sticker price. Many students pay far less — or nothing — after scholarships. The availability and generosity of scholarships varies by university, program level, and your home country.
          </p>
        </section>

        <section id="scholarships" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Scholarships</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Two major government scholarship programs cover tuition (and often accommodation and a living stipend) for international students in China:
          </p>
          <ul className="space-y-3 text-warm-gray list-disc pl-5 mb-4">
            <li>
              <strong className="text-charcoal">Chinese Government Scholarship (CSC)</strong> — The flagship scholarship program funded by the Chinese Ministry of Education. Covers full tuition, accommodation, health insurance, and a monthly stipend. Available for degree programs (bachelor&apos;s, master&apos;s, PhD) and some long-term language programs. Competitive, with applications typically due between January and April each year through the Chinese embassy in your country.
            </li>
            <li>
              <strong className="text-charcoal">Confucius Institute Scholarship (CIS)</strong> — Aimed at students enrolled in Confucius Institute programs or recommended by Confucius Institute teachers. Covers tuition, accommodation, and a monthly stipend for language study (typically 1 semester to 2 years) and degree programs. A strong HSK score is usually required.
            </li>
          </ul>
          <p className="text-warm-gray leading-relaxed">
            Individual universities also offer their own tuition waivers and partial scholarships. These are often easier to get than the big government programs. Apply directly through the university&apos;s international admissions office.
          </p>
        </section>

        <section id="bottom" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Bottom Line</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            China offers some of the most affordable language education in the world. A full semester of Chinese classes at a local university costs about the same as two weeks at an American language camp.
          </p>
          <p className="text-warm-gray leading-relaxed">
            The range is wide: ¥8,000–¥60,000 per year (estimate). Your actual cost depends where you go, what you study, and whether you secure a scholarship. The single best thing you can do to lower tuition is apply early and apply for every scholarship you qualify for.
          </p>
        </section>

        <CTABox
          headline="Planning Your Budget?"
          description="Tuition is only one piece of the puzzle. See the full picture with our complete guide to studying in China on a budget."
          buttonText="Read the Budget Guide"
          href="/study-in-china/budget-guide/"
        />
      </ContentPage>
    </>
  );
}
