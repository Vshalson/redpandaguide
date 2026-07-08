import type { Metadata } from "next";
import { ContentPage } from "@/components/sections/content-page";
import { JsonLd } from "@/components/json-ld";
import { DataTable } from "@/components/ui/data-table";
import { CTABox } from "@/components/ui/cta-box";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/study-in-china/online-vs-in-china/" },

  title: "Online vs In China: Compare Mandarin Study Paths",
  description: "Compare online vs in-country Mandarin study: costs, speaking progress, and cultural exposure. Honest advice on who each path suits and how to choose yours.",
  openGraph: { images: [{ url: "/og/study-in-china/online-vs-in-china.png", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Online vs In China: Compare Mandarin Study Paths",
          description:
            "Compare online vs in-country Mandarin study: costs, speaking progress, and cultural exposure. Honest advice on who each path suits and how to choose yours.",
          author: { "@type": "Person", name: site.author.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/study-in-china/online-vs-in-china/`,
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
            { "@type": "ListItem", position: 3, name: "Online vs In China" },
          ],
        }}
      />
      <ContentPage
        headline="Online vs In China"
        subheadline="Can you really learn Mandarin without going to China?"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Study in China", href: "/study-in-china/" },
          { label: "Online vs In China" },
        ]}
        tocItems={[
          { label: "Quick Comparison", href: "#comparison" },
          { label: "Who Online Suits", href: "#online-for" },
          { label: "Who In-Country Suits", href: "#inchina-for" },
          { label: "The Honest Take", href: "#honest-take" },
          { label: "Bottom Line", href: "#bottom-line" },
        ]}
      >
        <section id="comparison" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-6">
            Quick Comparison
          </h2>
          <p className="text-warm-gray leading-relaxed mb-6">
            Both paths can take you far. The difference is speed, depth, and
            what kind of Chinese you end up speaking. Here is the short version.
          </p>
          <DataTable
            headers={["Factor", "Online study", "In-country study"]}
            rows={[
              [
                "Cost",
                "Lower cost (estimate)",
                "Higher cost (estimate)",
              ],
              [
                "Speed of progress",
                "Slower without immersion",
                "Faster with daily exposure",
              ],
              [
                "Speaking practice",
                "Limited, you drive it",
                "Constant, natural practice",
              ],
              [
                "Cultural exposure",
                "Indirect, through media",
                "Direct, lived experience",
              ],
              [
                "Flexibility",
                "High — study anywhere, anytime",
                "Low — fixed location and schedule",
              ],
              [
                "Visa needed",
                "No",
                "Yes (X1 or X2 student visa)",
              ],
            ]}
            caption="Comparing key factors between online and in-country Mandarin study"
          />
        </section>

        <section id="online-for" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-6">
            Who Online Study Suits
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Online Mandarin study works well when you are testing the waters. If
            you are not sure you want to commit to living in China, starting
            online keeps your options open and your budget intact.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            A typical online setup costs around{" "}
            <strong className="text-charcoal">¥100 – ¥200 per hour</strong> for
            a private tutor on platforms like italki. With 2 – 3 lessons a week,
            you can build a solid foundation in pinyin, tones, and basic grammar
            without leaving your home.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Online is also a strong choice if you have a tight schedule, live
            far from a major city, or need to keep working while you study. You
            control the pace and the calendar.
          </p>
        </section>

        <section id="inchina-for" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-6">
            Who In-Country Study Suits
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Studying in China is for people who want to go all-in. You learn
            faster because the language is all around you — at the supermarket,
            on the subway, with your classmates. You cannot opt out of hearing
            Chinese.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            In-country study costs more. Tuition at a university language
            program runs{" "}
            <strong className="text-charcoal">¥8,000 – ¥25,000 per semester</strong>{" "}
            (estimate). You also pay for flights, rent, and food. But for many
            students, that extra cost is worth the jump in speaking confidence.
          </p>
          <p className="text-warm-gray leading-relaxed">
            In-country is the right path if you have the time, savings, and
            drive to make rapid progress. It forces you to use Chinese for real
            things — ordering food, asking for directions, making friends.
          </p>
        </section>

        <section id="honest-take" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-6">
            The Honest Take
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            Here is the truth: online is a great way to start, but being in
            China accelerates your speaking ability faster than anything else.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            A student who studies online for 6 months will have solid reading
            and listening skills. But a student who spends those same 6 months
            in China will almost always come out ahead on speaking fluency. The
            reason is simple: hours of real conversation per day, not per week.
          </p>
          <p className="text-warm-gray leading-relaxed">
            That does not mean online is bad. Online is an excellent first step.
            Many students do 3 – 6 months of online prep before coming to China,
            and they arrive with a huge advantage. The best approach is often
            both: start online, then go in-country when you are ready.
          </p>
        </section>

        <section id="bottom-line" className="mb-12">
          <h2 className="font-serif text-2xl text-charcoal mb-6">
            Bottom Line
          </h2>
          <p className="text-warm-gray leading-relaxed mb-4">
            If you are curious and on a budget, start online. You will learn a
            lot and figure out if Mandarin is for you without spending heavily.
          </p>
          <p className="text-warm-gray leading-relaxed mb-4">
            If you are committed and want the fastest path to real speaking
            ability, go in-country. The extra cost is an investment in speed.
          </p>
          <p className="text-warm-gray leading-relaxed">
            Not sure about the full cost of studying in China? Check the budget
            guide for a breakdown of tuition, housing, and living expenses.
          </p>
        </section>

        <CTABox
          headline="What Does It All Cost?"
          description="Get a detailed breakdown of tuition, housing, food, and other expenses for studying Mandarin in China."
          buttonText="View Budget Guide"
          href="/study-in-china/budget-guide/"
        />
      </ContentPage>
    </>
  );
}
