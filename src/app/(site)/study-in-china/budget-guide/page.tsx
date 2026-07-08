import type { Metadata } from "next";
import { ContentPage } from "@/components/sections/content-page";
import { JsonLd } from "@/components/json-ld";
import { CTABox } from "@/components/ui/cta-box";
import { DataTable } from "@/components/ui/data-table";
import { StatCallout } from "@/components/ui/stat-callout";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/study-in-china/budget-guide/" },

  title: "Student Budget Guide for China: Living Costs by City Tier",
  description:
    "Monthly living costs for students in China by city tier. Rent, food, transport, visa fees, and one-time expenses. Estimate-based numbers for planning.",
  openGraph: {
    images: [
      { url: "/og/study-in-china/budget-guide.png", width: 1200, height: 630 },
    ],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Student Budget Guide for China: Living Costs by City Tier",
          description:
            "Monthly living costs for students in China by city tier. Rent, food, transport, visa fees, and one-time expenses. Estimate-based numbers for planning.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/study-in-china/budget-guide/`,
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
              name: "Study in China",
              item: `${site.url}/study-in-china/`,
            },
            { "@type": "ListItem", position: 3, name: "Budget Guide" },
          ],
        }}
      />
      <ContentPage
        headline="Budget Guide"
        subheadline="How much you will actually spend living and studying in China."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Study in China", href: "/study-in-china/" },
          { label: "Budget Guide" },
        ]}
        tocItems={[
          { label: "Monthly Living Costs", href: "#monthly-costs" },
          { label: "One-Time Costs", href: "#one-time-costs" },
          { label: "Cheap vs Expensive Cities", href: "#cities-comparison" },
          { label: "Tips to Save Money", href: "#saving-tips" },
        ]}
      >
        <section id="monthly-costs" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Monthly Living Costs
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Your monthly budget depends heavily on which city you choose. China
            has a wide gap between expensive Tier-1 cities (Beijing, Shanghai,
            Shenzhen) and more affordable Tier-2 cities (Guangzhou, Chengdu,
            Hangzhou, Nanjing). The table below gives you a realistic range for
            each category.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4 text-sm">
            All figures are in Yuan (CNY / RMB). Ranges are estimates based on
            2024-2025 student budgets. Actual costs vary by lifestyle, location,
            and spending habits.
          </p>
          <DataTable
            caption="Estimated monthly costs in CNY for international students (2024-2025)."
            headers={[
              "Category",
              "Tier-1 City (Beijing, Shanghai, Shenzhen)",
              "Tier-2 City (Guangzhou, Chengdu, Hangzhou)",
            ]}
            rows={[
              [
                "Rent (shared apt or dorm)",
                "¥2,500 - ¥5,000",
                "¥1,500 - ¥3,000",
              ],
              ["Food (canteen + eating out)", "¥1,800 - ¥3,000", "¥1,200 - ¥2,200"],
              ["Transport (metro + bus)", "¥200 - ¥400", "¥100 - ¥250"],
              ["Phone + Internet", "¥100 - ¥200", "¥80 - ¥150"],
              [
                "Misc (supplies, toiletries, SIM)",
                "¥500 - ¥1,000",
                "¥300 - ¥700",
              ],
            ]}
          />
        </section>

        <section id="one-time-costs" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            One-Time Costs
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Before you arrive, you will need to cover several upfront expenses.
            These are estimates and can change based on your home country, the
            season, and the specific university requirements.
          </p>
          <ul className="space-y-3 text-warm-gray list-disc pl-5">
            <li>
              <strong>Student visa (X1 / X2)</strong> — Approximately
              ¥400-¥1,000 depending on your home country and processing type.
              Some countries charge reciprocity fees.
            </li>
            <li>
              <strong>Medical check-up</strong> — Required for the X1 visa.
              Costs about ¥500-¥800 at an authorized hospital in China.
            </li>
            <li>
              <strong>Housing deposit</strong> — Most university dorms and
              private apartments ask for 1-2 months rent as deposit. Expect
              ¥2,000-¥5,000.
            </li>
            <li>
              <strong>Flight (round trip or one-way)</strong> —
              ¥3,000-¥8,000 depending on departure country and season. Book
              early for better prices.
            </li>
            <li>
              <strong>Residence permit fee</strong> — After arriving, you apply
              for a residence permit. This costs ¥400-¥800 and is valid for the
              duration of your studies.
            </li>
          </ul>
        </section>

        <section id="cities-comparison" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Cheap vs Expensive Cities
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            The difference between city tiers is real. On a student budget, the
            choice of city can change your monthly costs by 30-50%.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            <strong>Tier-1 cities</strong> (Beijing, Shanghai, Shenzhen) have
            higher rent, more expensive imported groceries, and a wider range of
            international restaurants. A shared apartment in central Shanghai
            can easily cost ¥5,000+ per month. That same amount in Guangzhou or
            Chengdu could cover a nice one-bedroom.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            <strong>Tier-2 cities</strong> (Guangzhou, Chengdu, Hangzhou,
            Nanjing, Wuhan, Xi&apos;an) offer much better value. Rent is 30-50%
            cheaper, and local food is even more affordable. You get the same
            high-speed rail, metro systems, and modern infrastructure for a
            fraction of the cost.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            Smaller cities like Kunming, Qingdao, or Suzhou are even cheaper.
            Some university towns have dorms for as little as ¥6,000-¥10,000 per
            year. The trade-off is fewer international amenities, less English
            spoken, and fewer direct flights home.
          </p>

          <StatCallout
            value="¥3,200 - ¥9,600 /month"
            label="Estimated total monthly costs for a student (rent + food + transport + phone + misc), depending on city tier and lifestyle."
          />
        </section>

        <section id="saving-tips" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-4">
            Tips to Save Money
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Living cheaply in China is easier than in most Western countries.
            These strategies can cut your monthly costs by 30% or more.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="rounded-lg bg-cream border border-stone p-5">
              <h3 className="font-medium text-charcoal mb-2">
                Live in the university dorm
              </h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                University dorms cost ¥6,000-¥15,000 per year (¥500-¥1,250 per
                month) including utilities and internet. Private apartments near
                campus are 2-3x more expensive. The dorm also puts you closer to
                classmates and campus life.
              </p>
            </div>
            <div className="rounded-lg bg-cream border border-stone p-5">
              <h3 className="font-medium text-charcoal mb-2">
                Eat at the university canteen
              </h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                A filling meal at a university canteen costs ¥8-¥20. Eating out
                at local restaurants costs ¥25-¥50. Western restaurants in
                Tier-1 cities cost ¥60-¥120. If you cook at the dorm, a
                weekly grocery trip costs about ¥150-¥250.
              </p>
            </div>
            <div className="rounded-lg bg-cream border border-stone p-5">
              <h3 className="font-medium text-charcoal mb-2">
                Use public transport
              </h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Metro and bus fares are cheap: ¥3-¥7 per trip in most cities.
                A student metro card gives discounts in some cities. Avoid
                taxis and ride-hailing (Didi) for daily commutes. A monthly
                metro pass costs ¥100-¥250 depending on the city.
              </p>
            </div>
            <div className="rounded-lg bg-cream border border-stone p-5">
              <h3 className="font-medium text-charcoal mb-2">
                Get a local SIM early
              </h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                China Unicom, China Mobile, and China Telecom offer student
                plans for ¥30-¥80 per month with 10-40 GB data. International
                roaming plans from home are much more expensive. Bring your
                passport to any store to get a SIM on arrival.
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-cream border border-stone p-5 mt-6">
            <h3 className="font-medium text-charcoal mb-2">
              Other quick savings
            </h3>
            <p className="text-sm text-warm-gray leading-relaxed">
              Buy a used bike or electric scooter (¥200-¥800) instead of daily
              metro rides. Shop at local wet markets for produce and meat
              (30-50% cheaper than supermarkets). Split a VPN with classmates
              (¥30-¥60 per person per month). Use Taobao and Pinduoduo for
              household items instead of Imported goods stores.
            </p>
          </div>
        </section>

        <CTABox
          headline="Ready to Plan Your Finances?"
          description="Tuition is your biggest cost. See our breakdown of semester fees by university and program before you decide."
          buttonText="See Tuition Costs"
          href="/study-in-china/tuition-costs/"
        />
      </ContentPage>
    </>
  );
}
