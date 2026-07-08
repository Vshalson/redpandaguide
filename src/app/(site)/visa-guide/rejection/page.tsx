import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/rejection/" },
  
  title: "What If Your China Visa Is Rejected?",
  description: "Common reasons for China student visa application rejection, refund policies, and practical advice on how to reapply successfully if your application is denied.",
  openGraph: {
    images: [{ url: "/og/visa-guide/rejection.png", width: 1200, height: 630 }],
  },
};

import { ContentPage } from "@/components/sections/content-page";
import { DataTable } from "@/components/ui/data-table";
import { CTABox } from "@/components/ui/cta-box";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";

export default function Page() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "What If Your China Visa Is Rejected?",
        description: "Common reasons for China visa rejection, refund policies, and how to reapply successfully the next time.",
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/rejection/`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Visa Guide", item: `${site.url}/visa-guide/` },
          { "@type": "ListItem", position: 3, name: "Rejection" },
        ],
      }} />
    <ContentPage
      headline="What Happens If Your Visa Is Rejected?"
      subheadline="Common reasons, refunds, and how to reapply."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa Guide", href: "/visa-guide/" }, { label: "Rejection" }]}
      tocItems={[
        { label: "Common Reasons", href: "#reasons" },
        { label: "What the Officer Says", href: "#says" },
        { label: "Refunds", href: "#refunds" },
        { label: "How to Reapply", href: "#reapply" },
        { label: "If You Are Already in China", href: "#china" },
      ]}
    >
      <section id="reasons" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Common Reasons for Rejection</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          Chinese visa officers rarely explain rejections in detail. But based on collective experience, these are the most common causes:
        </p>
        <DataTable
          headers={["Reason", "Why it happens", "How to avoid"]}
          rows={[
            ["Incomplete documents", "Missing JW form, wrong photo size, blank form fields", "Use a checklist; triple-check before appointment"],
            ["Insufficient funds", "Balance too low or suspicious recent deposits", "Show 3+ months of stable balance above minimum"],
            ["Suspicious travel history", "Previous overstay, rejection, or visa from sensitive country", "Explain in cover letter; show changed circumstances"],
            ["Unconvincing study plan", "Officer believes you will work or overstay", "Detailed, realistic cover letter with post-study plans"],
            ["School not recognized", "Unlicensed or blacklisted institution", "Verify school's license before enrolling"],
            ["Nationality-specific issues", "Higher scrutiny for some passport holders", "Extra documentation and patience"],
          ]}
        />
      </section>

      <section id="says" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">What the Officer Says</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          When rejected, you typically hear one of these:
        </p>
        <ul className="space-y-3 text-warm-gray list-disc pl-5">
          <li><strong>"Your application does not meet the requirements."</strong> — Vague but common. Could be any issue above.</li>
          <li><strong>"We need additional documents."</strong> — Not a rejection, but a delay. Submit what they ask promptly.</li>
          <li><strong>"Please apply again after [date]."</strong> — Sometimes given if they want more time or if there is a temporary issue.</li>
          <li><strong>No explanation at all.</strong> — Your passport is returned with no sticker. This is the most frustrating outcome.</li>
        </ul>
        <p className="text-warm-gray leading-relaxed mt-4">
          Officers are not required to explain. Politely ask what was missing, but do not argue. You can reapply.
        </p>
      </section>

      <section id="refunds" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">Refunds</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          The visa fee is not refunded if your application is rejected. This is standard policy worldwide.
        </p>
        <p className="text-warm-gray leading-relaxed mb-4">
          School deposits are a different story:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>Some schools refund deposits if your visa is rejected (with proof of rejection)</li>
          <li>Others keep a portion as an administrative fee</li>
          <li>A few schools keep the entire deposit</li>
        </ul>
        <div className="rounded-lg bg-teal/5 border border-teal/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Before paying any deposit</p>
          <p className="text-sm text-warm-gray">
            Ask the school: "What is your refund policy if my visa is rejected?" Get the answer in writing (email is fine). This can save you hundreds of dollars.
          </p>
        </div>
      </section>

      <section id="reapply" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">How to Reapply</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          You can reapply immediately — there is no mandatory waiting period. But reapplying with the same documents usually produces the same result.
        </p>
        <ol className="space-y-3 text-warm-gray list-decimal pl-5">
          <li><strong>Identify the weakness.</strong> Review your documents honestly. Was it the funds proof? The cover letter? The school choice?</li>
          <li><strong>Fix the issue.</strong> Add a stronger bank statement, rewrite your cover letter, or choose a more reputable school.</li>
          <li><strong>Add supporting documents.</strong> A letter from your employer, proof of property ownership, or family ties can strengthen your case.</li>
          <li><strong>Rebook and reapply.</strong> Pay the fee again. Bring the new documents plus a brief explanation of what changed.</li>
        </ol>
        <p className="text-warm-gray leading-relaxed mt-4">
          If rejected twice, consider applying through a different visa center or waiting 3–6 months before trying again.
        </p>
      </section>

      <section id="china" className="mb-12">
        <h2 className="font-serif text-2xl text-charcoal mb-4">If You Are Already in China</h2>
        <p className="text-warm-gray leading-relaxed mb-4">
          If your visa extension or conversion is rejected while you are in China, the situation is more urgent:
        </p>
        <ul className="space-y-2 text-warm-gray list-disc pl-5">
          <li>You typically have 10 days to leave the country or regularize your status</li>
          <li>Overstaying results in fines (¥500/day, up to ¥10,000) and possible detention</li>
          <li>Repeated overstays can lead to a ban from re-entering China</li>
          <li>Go to the PSB immediately if your application is rejected — they may grant a short extension to sort things out</li>
        </ul>
        <div className="rounded-lg bg-terra/5 border border-terra/20 p-5 my-4">
          <p className="text-sm text-charcoal font-medium mb-2">Stay calm</p>
          <p className="text-sm text-warm-gray">
            Most visa issues are solvable if addressed promptly. Panic leads to bad decisions. Take a breath, gather your documents, and talk to your school's international office or a reputable visa agent.
          </p>
        </div>
      </section>

      <CTABox
        headline="Dealing with a rejection?"
        description="We have helped students reapply successfully. Tell us what happened and we will identify what to fix."
        buttonText="Get Matched"
        href="/get-matched/"
      />
    </ContentPage>
    </>
  );
}
