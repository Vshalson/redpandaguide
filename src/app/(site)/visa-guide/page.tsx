import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/visa-guide/" },
  
  title: "Visa Guide",
  description: "Step-by-step Chinese student visa guide for both X1 and X2 visas. Documents, timelines, fees, and how to avoid common mistakes that lead to rejection.",
  openGraph: {
    images: [{ url: "/og/visa-guide.png", width: 1200, height: 630 }],
  },
};

import { PillarHero } from "@/components/sections/pillar-hero";
import { GuideCard } from "@/components/ui/guide-card";
import { VisaWizard } from "@/components/sections/visa-wizard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";

const visaGuides = [
  {
    href: "/visa-guide/x2-visa/",
    title: "X2 Visa Guide",
    description: "For short-term study (less than 6 months). Requirements, timeline, documents, and fees.",
  },
  {
    href: "/visa-guide/x1-visa/",
    title: "X1 Visa Guide",
    description: "For long-term study (6+ months). Includes residence permit conversion after arrival.",
  },
  {
    href: "/visa-guide/rejection/",
    title: "Rejection & Reapplication",
    description: "Common reasons for rejection, whether fees are refunded, and how to reapply.",
  },
  {
    href: "/visa-guide/cover-letter/",
    title: "Cover Letter Guide",
    description: "A complete template with annotations explaining what to write in each section.",
  },
];

export default function VisaGuidePage() {
  return (
    <div>
      <PillarHero
        headline="The Complete Guide to Chinese Student Visas"
        subheadline="X1 or X2? Step-by-step applications, required documents, timelines, fees, and how to avoid the mistakes that get people rejected."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Visa Guide" },
        ]}
        background="texture"
      />

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Visa Guide - Red Panda Guide",
        description: "Step-by-step Chinese student visa guide for X1 and X2 visas. Documents, timelines, fees, and how to avoid common rejection mistakes.",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Visa Guide" },
          ],
        },
        author: { "@type": "Person", name: site.author.name },
        publisher: { "@type": "Organization", name: site.name },
        mainEntityOfPage: `${site.url}/visa-guide/`,
      }} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        {/* X1 vs X2 Decision Cards */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Link
              href="/visa-guide/x2-visa/"
              className="group rounded-xl bg-cream border border-stone p-8 hover:border-teal hover:shadow-lg transition-all"
            >
              <span className="inline-block rounded-full bg-teal/10 px-3 py-1 text-xs font-medium text-teal mb-4">
                Short-Term
              </span>
              <h2 className="font-serif text-2xl text-charcoal mb-3 group-hover:text-teal transition-colors">
                X2 Visa
              </h2>
              <p className="text-warm-gray mb-4">
                Studying for less than 6 months at a private language school or short course.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm text-warm-gray">
                  <span className="text-teal mt-0.5">•</span>
                  Valid for course duration (up to 180 days)
                </li>
                <li className="flex items-start gap-2 text-sm text-warm-gray">
                  <span className="text-teal mt-0.5">•</span>
                  No residence permit required
                </li>
                <li className="flex items-start gap-2 text-sm text-warm-gray">
                  <span className="text-teal mt-0.5">•</span>
                  Single or double entry
                </li>
              </ul>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-teal">
                Full X2 Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              href="/visa-guide/x1-visa/"
              className="group rounded-xl bg-cream border border-stone p-8 hover:border-teal hover:shadow-lg transition-all"
            >
              <span className="inline-block rounded-full bg-deep-ink/10 px-3 py-1 text-xs font-medium text-deep-ink mb-4">
                Long-Term
              </span>
              <h2 className="font-serif text-2xl text-charcoal mb-3 group-hover:text-teal transition-colors">
                X1 Visa
              </h2>
              <p className="text-warm-gray mb-4">
                Studying for 6 months or longer at a university or degree program.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm text-warm-gray">
                  <span className="text-teal mt-0.5">•</span>
                  Convert to residence permit within 30 days
                </li>
                <li className="flex items-start gap-2 text-sm text-warm-gray">
                  <span className="text-teal mt-0.5">•</span>
                  Multiple entry
                </li>
                <li className="flex items-start gap-2 text-sm text-warm-gray">
                  <span className="text-teal mt-0.5">•</span>
                  Requires physical examination in China
                </li>
              </ul>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-teal">
                Full X1 Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </section>

        {/* Mini Wizard */}
        <section className="mb-16">
          <h2 className="font-serif text-2xl text-charcoal mb-6">
            Not sure which you need?
          </h2>
          <VisaWizard />
        </section>

        {/* All Guides */}
        <section>
          <h2 className="font-serif text-2xl text-charcoal mb-8">All Visa Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visaGuides.map((guide) => (
              <GuideCard key={guide.href} {...guide} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
