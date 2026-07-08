import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/learn-chinese/hsk-guide/career-opportunities/" },

  title: "HSK Career Opportunities",
  description: "Career doors by HSK level — from basic workplace roles to professional jobs in trade, tech, tourism, education, and diplomacy. An honest, realistic look.",
  openGraph: {
    images: [{ url: "/og/learn-chinese/hsk-guide/career-opportunities.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { JsonLd } from "@/components/json-ld";
import { CTABox } from "@/components/ui/cta-box";
import { DataTable } from "@/components/ui/data-table";
import { StatCallout } from "@/components/ui/stat-callout";
import { site } from "@/data/site";

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Career Opportunities with HSK",
          description: "An honest look at career paths unlocked by each HSK level, from basic workplace Chinese to professional roles in multinational companies and diplomacy.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/learn-chinese/hsk-guide/career-opportunities/`,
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
            { "@type": "ListItem", position: 4, name: "Career Opportunities" },
          ],
        }}
      />
      <ContentPage
        headline="Career Opportunities with HSK"
        subheadline="What each HSK level opens up career-wise — honestly."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Learn Chinese", href: "/learn-chinese/" },
          { label: "HSK Guide", href: "/learn-chinese/hsk-guide/" },
          { label: "Career Opportunities" },
        ]}
        tocItems={[
          { label: "HSK Levels & Careers", href: "#levels" },
          { label: "Industries That Value Mandarin", href: "#industries" },
          { label: "The Honest Truth", href: "#honest" },
        ]}
      >
        <section id="levels" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">HSK Levels & Career Doors</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Each HSK level unlocks different kinds of opportunities. Here is a realistic picture of what employers actually look for — not the idealized version you will find on marketing sites.
          </p>

          <DataTable
            headers={["HSK Level", "Career Doors It Opens"]}
            rows={[
              ["HSK 1–2", "Limited direct career value. Shows initiative to employers but is not enough for workplace communication. Useful for travelers, service industry greetings, or entry-level roles in Chinese-run businesses abroad."],
              ["HSK 3", "Basic workplace Chinese. You can handle routine conversations: introduce yourself, discuss your work, understand simple instructions. Some sourcing, logistics, or factory coordinator roles consider HSK 3 acceptable if your English is strong."],
              ["HSK 4", "Functional workplace Chinese. You can participate in meetings, write basic emails, and understand most daily work conversations. A common entry point for roles in international trade, customer support, and junior positions at China-based companies."],
              ["HSK 5", "Professional working proficiency. You can discuss complex topics, read news and reports, and write formal documents. Many professional roles — business development, project management, higher-level sourcing — list HSK 5 as the minimum requirement."],
              ["HSK 6", "Near-native fluency. You can handle negotiations, legal documents, and high-stakes communication. Opens doors to translation, interpreting, diplomacy, academic research, and senior management at Chinese companies or multinationals operating in China."],
            ]}
            caption="General guidance, not guarantees. Real outcomes depend on speaking ability and experience."
          />
        </section>

        <StatCallout value="HSK 5+" label="Common minimum threshold for professional roles requiring Mandarin" />

        <section id="industries" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">Industries That Value Mandarin</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Mandarin skills are most valuable in industries with direct connections to China. These are the sectors where HSK certification makes a real difference on your resume.
          </p>

          <ul className="list-disc pl-6 text-warm-gray leading-relaxed space-y-2">
            <li><strong className="text-charcoal">International Trade &amp; Sourcing</strong> — China is the world&apos;s largest exporter. Companies that source products from Chinese factories need staff who can communicate directly with suppliers, negotiate prices, and handle logistics. HSK 4–5 is common for coordinator roles.</li>
            <li><strong className="text-charcoal">Manufacturing & Supply Chain</strong> — Factory managers, quality control inspectors, and supply chain specialists in China need practical Mandarin daily. HSK 3–4 can get you started; HSK 5 opens senior positions.</li>
            <li><strong className="text-charcoal">Technology</strong> — Chinese tech companies (Huawei, ByteDance, Tencent, Alibaba) hire foreign talent for global roles. Mandarin skills are a strong differentiator for business development, product management, and marketing positions aimed at Chinese-speaking markets.</li>
            <li><strong className="text-charcoal">Tourism & Hospitality</strong> — Hotels, travel agencies, and airlines serving Chinese tourists value Mandarin-speaking staff. HSK 3–4 is often sufficient for front-line roles.</li>
            <li><strong className="text-charcoal">Education</strong> — Teaching English or other subjects at Chinese schools, universities, or international programs. Mandarin skills help with daily life, parent communication, and administrative tasks. Some schools prefer or require HSK 4+.</li>
            <li><strong className="text-charcoal">Diplomacy & Government</strong> — Foreign service roles, trade commissions, and non-profits with China programs. These typically require HSK 5 or 6 plus relevant experience and education.</li>
            <li><strong className="text-charcoal">Translation & Interpreting</strong> — Professional translation work generally requires HSK 6 and specialized training. Freelance opportunities exist in document translation, subtitling, and interpretation for business meetings.</li>
          </ul>
        </section>

        <section id="honest" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">The Honest Truth</h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            HSK certification alone will not get you a job. It is one signal to employers, not a guarantee. Here is what matters just as much:
          </p>

          <ul className="list-disc pl-6 text-warm-gray leading-relaxed space-y-2">
            <li><strong className="text-charcoal">Speaking ability matters more than test scores.</strong> Many people pass HSK 4 or 5 but struggle in real conversations. Employers will interview you in Mandarin. If you cannot hold a natural conversation at your claimed level, the certificate means little.</li>
            <li><strong className="text-charcoal">Experience and skills still come first.</strong> Mandarin is a bonus skill, not a replacement for professional qualifications. A software engineer with HSK 4 is more hireable than a Mandarin major with HSK 6 and no other marketable skills.</li>
            <li><strong className="text-charcoal">Location matters.</strong> Opportunities are concentrated in cities with strong economic ties to China — Shanghai, Beijing, Shenzhen, Guangzhou, and increasingly Southeast Asian business hubs. Remote work options also exist but are less common.</li>
            <li><strong className="text-charcoal">The job market changes.</strong> Demand for Mandarin speakers varies by industry, economic conditions, and political relations between countries. Do your own research on current conditions in your target field and location.</li>
          </ul>
        </section>

        <CTABox
          headline="Not sure where to start?"
          description="Tell us about your goals and we will help you find the right HSK level and study path for your career."
          buttonText="Get Matched"
          href="/get-matched/"
        />
      </ContentPage>
    </>
  );
}
