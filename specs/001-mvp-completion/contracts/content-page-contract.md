# Contract: ContentPage component pattern

**Branch**: `001-mvp-completion` | **Date**: 2026-07-04

Every guide page (city, visa, HSK, study-in-china, blog) renders through the `ContentPage` component (`src/components/sections/content-page.tsx`). This contract defines the props and the surrounding page shape so the 10 placeholder pages match the existing city/blog pages exactly.

## `ContentPage` props

```ts
interface ContentPageProps {
  headline: string;                                  // page H1
  subheadline?: string;                              // tagline under H1
  breadcrumbs: { label: string; href?: string }[];   // breadcrumb trail (last item = current, no href)
  tocItems?: { label: string; href: string; active?: boolean }[]; // TOC sidebar (anchor links to section ids)
  children: React.ReactNode;                         // the article body: sections, tables, callouts, CTA
}
```

- `tocItems` is optional but expected on long guides. Each `href` is an anchor (`#section-id`) matching a `section[id="section-id"]` in the body. The `active` state is set by the scroll-spy (R6) — leave undefined for static render; the client scroll-spy updates it.
- `breadcrumbs` drives both the visible breadcrumb (in `PillarHero`) and the `BreadcrumbList` JSON-LD (keep them in sync).

## Page shape (the pattern every guide page follows)

```tsx
import type { Metadata } from "next";
import { ContentPage } from "@/components/sections/content-page";
import { JsonLd } from "@/components/json-ld";
import { DataTable } from "@/components/ui/data-table";
import { CTABox } from "@/components/ui/cta-box";
// ...other UI components as needed

export const metadata: Metadata = {
  alternates: { canonical: "/<route>/" },
  title: "<unique title>",
  description: "<150–160 char unique description>",
  openGraph: { images: [{ url: "/og/<route>.png", width: 1200, height: 630 }] },
};

export default function Page() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", /* ... */ }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", /* ... */ }} />
      <ContentPage
        headline="..."
        subheadline="..."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "..." }, { label: "Current" }]}
        tocItems={[{ label: "Section 1", href: "#section-1" }, ...]}
      >
        <section id="section-1" className="mb-12">
          {/* prose */}
        </section>
        <section id="section-2" className="mb-12">
          <DataTable ... />
        </section>
        {/* ... */}
        <CTABox headline="..." body="..." ctaLabel="..." ctaHref="..." />
      </ContentPage>
    </>
  );
}
```

## Available UI components (existing — reuse, do not recreate)

- `CTABox` — end-of-article conversion box (FR-005)
- `PullQuote` — Instrument Serif italic quote with left rule (blog)
- `StatCallout` — large teal number + label
- `DataTable` — clean table with alternating row shading (cost/comparison)
- `CityComparisonStrip` — horizontal strip of 3 city cards (city guides only)
- `Timeline` — horizontal (desktop) / vertical (mobile) milestone timeline
- `StepWizard` — reusable stepper (visa application process, etc.)
- `AuthorByline` — avatar + name + role (blog)
- `StarRating` — ease-of-life ratings (city guides)
- `ScrollSpyToc` / `TocSidebar` — TOC with active-section highlighting (R6)

## Rules

- **Reuse** these components. Do not invent parallel components.
- Every guide page ends with a `CTABox` guiding to a logical next step (FR-005).
- Section ids must match `tocItems.href` anchors exactly.
- No "coming soon" or placeholder copy anywhere in `children` (FR-001/SC-001).
- The 10 placeholder pages currently render only `<ContentPage><p>Detailed guide coming soon...</p></ContentPage>` — replace that body with real sections per R5.