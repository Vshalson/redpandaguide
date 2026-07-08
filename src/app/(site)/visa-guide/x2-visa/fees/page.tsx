import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/x2-visa/fees/" },
  
  title: "X2 Visa Fees",
  description: "Current X2 visa fees broken down by nationality, express processing costs, service charges, and all extra expenses to include in your visa application budget.",
  openGraph: {
    images: [{ url: "/og/visa-guide/x2-visa/fees.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { DataTable } from "@/components/ui/data-table";
import { StatCallout } from "@/components/ui/stat-callout";
import { CTABox } from "@/components/ui/cta-box";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";

export default function Page() {
  return (<>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "X2 Visa Fees",
        description: "Current X2 visa fees by nationality, express processing costs, and extra charges to budget for your application.",
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/x2-visa/fees/`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
          { "@type": "ListItem", position: 3, name: "X2 Visa", item: `${site.url}/visa-guide/x2-visa/` },
          { "@type": "ListItem", position: 4, name: "Fees" },
        ],
      }} />
    <ContentPage
      headline="X2 Visa Fees"
      subheadline="School fees, visa fees, physical exam costs, and total budget."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "X2 Visa", href: "/visa-guide/x2-visa/" }, { label: "Fees" }]}
      tocItems={[
        { label: "Visa Fees", href: "#visa" },
        { label: "School Costs", href: "#school" },
        { label: "Other Costs", href: "#other" },
        { label: "Total Budget", href: "#total" },
      ]}
    >
      <section id="visa" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Visa Application Fees</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Visa fees depend on your nationality, number of entries, and processing speed. These are the standard fees charged by Chinese embassies and visa centers as of 2024–2025.
        </p>
        <DataTable
          headers={["Nationality", "Single Entry", "Double Entry", "Express Surcharge"]}
          rows={[
            ["United States", "$140", "$140", "$25"],
            ["United Kingdom", "£151", "£151", "£25"],
            ["Australia", "AUD 109.50", "AUD 139.50", "AUD 50"],
            ["Canada", "CAD 100", "CAD 100", "CAD 50"],
            ["EU citizens", "€60–126", "€60–126", "€25–35"],
            ["India", "INR 3,900", "INR 5,850", "INR 2,000"],
          ]}
        />
        <p className="text-xs text-pale-ash mt-3">Fees change without notice. Always check your local CVASC website for current pricing.</p>
      </section>

      <section id="school" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">School Costs</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Tuition varies wildly depending on the school type, city, and course length.
        </p>
        <DataTable
          headers={["School Type", "1 Month", "3 Months", "6 Months"]}
          rows={[
            ["Private language school", "$300–600", "$800–1,500", "$1,500–2,800"],
            ["University language program", "$400–800", "$1,000–2,000", "$2,000–3,500"],
            ["Top-tier university (Fudan, Beida)", "N/A", "$1,500–2,500", "$2,500–4,000"],
          ]}
        />
        <p className="text-warm-gray leading-relaxed mt-4">
          Most schools require a deposit ($200–500) to issue your admission documents. This is usually deducted from your total tuition.
        </p>
      </section>

      <section id="other" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Other Costs</h2>
        <DataTable
          headers={["Item", "Cost (USD)", "Notes"]}
          rows={[
            ["Flight (round trip)", "$500–1,500", "Varies by season and origin"],
            ["Travel insurance", "$100–300", "Often required by schools"],
            ["Health check (if needed)", "$50–150", "Not required for X2 in most cases"],
            ["Document translation", "$20–50", "If admission letter needs translation"],
            ["Courier (school documents)", "$30–80", "DHL/FedEx from China"],
            ["Photo printing", "$10–20", "If you do not bring your own"],
            ["VPN subscription", "$50–100/yr", "Essential for internet access"],
          ]}
        />
      </section>

      <section id="total" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Total Budget</h2>
        <StatCallout value="$2,500–5,000" label="Total first-month budget (excluding flights)" />
        <p className="text-warm-gray leading-relaxed mb-4">
          This covers your visa, school deposit, first month of tuition, accommodation setup, and living expenses. Add $500–1,500 for your flight.
        </p>
        <DataTable
          headers={["Scenario", "Low Estimate", "High Estimate"]}
          rows={[
            ["Budget student, small city, 3-month course", "$2,500", "$4,000"],
            ["Mid-range, tier-2 city, 6-month course", "$4,500", "$7,500"],
            ["Comfortable, Shanghai/Beijing, 6-month course", "$7,000", "$12,000"],
          ]}
        />
      </section>

      <CTABox
        headline="Need a precise budget?"
        description="Tell us your city, school type, and lifestyle preferences. We will build a realistic monthly budget for you."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
  </>
  );
}
