# Data Model: Red Panda Guide MVP Completion

**Branch**: `001-mvp-completion` | **Date**: 2026-07-04

This feature is a static content site with one client-side form. There is no database and no server-side data layer. The "data model" is therefore the set of content entities the site renders, the static data files that drive shared chrome, and the in-memory/persisted shape of a Get Matched lead. Each entity maps to an existing Next.js page or `src/data/*` module.

## Entities

### City
A guide page for one of eight cities.
- **Slug**: `beijing | shanghai | guangzhou | shenzhen | chengdu | foshan | kunming | zhuhai`
- **Route**: `/cities/{slug}/`
- **Attributes**: name, tagline, vibe (prose), cost-of-living (table), language-schools (list), visa-processing (callout), ease-of-life (star ratings), bottom-line (summary), hero image (`/images/cities/{slug}.jpg`), comparison relationships (3 other cities)
- **Rendering**: `src/app/(site)/cities/{slug}/page.tsx` via `ContentPage` + `DataTable` + `StarRating` + `CityComparisonStrip` + `CTABox`
- **Structured data**: `Article` + `BreadcrumbList` (to add — see R7)
- **Status**: real content exists for all 8; hero images missing (R3)

### VisaGuide
A page in the visa pillar.
- **Types**: X1 visa (sub-pages: Requirements, Application Process, Timeline, Documents), X2 visa (sub-pages: Requirements, Application Process, Timeline, Documents, Fees), X1 vs X2, Visa Extension in China, Physical Examination, Rejection, Cover Letter
- **Route**: `/visa-guide/...`
- **Attributes**: prose, timelines, document checklists, fee tables, warning callouts
- **Structured data**: `Article` + `BreadcrumbList` (to add)
- **Status**: real content exists; no imagery required

### HSKGuide
A page in the HSK pillar.
- **Sub-pages**: What is HSK, HSK Levels Explained, How to Prepare, HSK and Visas, Career Opportunities
- **Route**: `/learn-chinese/hsk-guide/{sub-page}/`
- **Attributes**: prose, level tables, preparation advice, visa linkage, career outcomes
- **Structured data**: `Article` + `BreadcrumbList` (to add)
- **Status**: **PLACEHOLDER — author real content (R5)**

### StudyInChinaGuide
A page in the study-in-china pillar.
- **Sub-pages**: Budget Guide, How to Find a School, Immersion Advantage, Online vs in China, Tuition Costs
- **Route**: `/study-in-china/{sub-page}/`
- **Attributes**: prose, budget tables, school-finding steps, comparison callouts
- **Structured data**: `Article` + `BreadcrumbList` (to add)
- **Status**: **PLACEHOLDER — author real content (R5)**

### BlogArticle
A long-form personal-experience post.
- **Current articles**: cost-of-living-foshan, guangzhou-vs-chengdu, hsk-4-eight-months, what-i-wish-i-knew-x2-visa
- **Route**: `/blog/{slug}/`
- **Attributes**: title, feature image (`/images/blog/{slug}.jpg`), author byline, pull quotes, TOC, reading experience, related-articles + CTA at end
- **Rendering**: `ContentPage` + `PullQuote` + `AuthorByline` + `CTABox`
- **Structured data**: `Article` (exists)
- **Status**: real content exists; feature images missing (R3)

### Lead (Get Matched Submission)
A prospective student's form submission. Client-side only + POST to form backend.
- **Steps/fields**: About You (name, email), Goal (study goal), Preference (city/class type), Details (free text), Review (confirm)
- **Validation**: react-hook-form + zod schema (existing)
- **Lifecycle**: `in-progress` (client-side state) → `submitting` (POST to form-backend) → `submitted` (success state + thank-you page) → `retained` (persisted to `sessionStorage`, read on thank-you reload). Failure path: `error` (retry, data preserved).
- **Persistence key**: a stable `sessionStorage` key (e.g. `rpm_get_matched_submission`) holding the submitted JSON.
- **Destination**: Formspree endpoint (env var `NEXT_PUBLIC_FORMSPREE_ENDPOINT`) — emails the team.
- **PII**: name + email + free-text details. Privacy note near submit (FR-012a). No cookies, no analytics PII.

### FAQ
A question-and-answer entry.
- **Source**: `src/data/faqs.ts`
- **Attributes**: question, answer, category
- **Route**: `/faq/`
- **Structured data**: `FAQPage` (exists)

## Static data files (existing — no schema changes)

- `src/data/site.ts` — `site` const: name, tagline, url (`https://redpandaguide.com`), author `{ name, context }`, contact email. Used for metadata, JSON-LD `author`/`publisher`, OG.
- `src/data/navigation.ts` — `mainNav: NavItem[]` (with `children` + `featured`) and `footerNav`. Drives header mega-menu and footer. **No changes needed** — the 10 placeholder pages are already linked here.
- `src/data/faqs.ts` — FAQ entries. **No changes needed.**

## Component contract (the content-page pattern)

Every guide page follows the same pattern (see `contracts/content-page-contract.md`):

```tsx
export const metadata: Metadata = {
  alternates: { canonical: "/<route>/" },
  title: "...",
  description: "150–160 chars unique",
  openGraph: { images: ["/og/<route>.png"] },
};

export default function Page() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article" /* or BreadcrumbList */, ... }} />
      <ContentPage headline="..." subheadline="..." breadcrumbs={[...]} tocItems={[...]}>
        {/* sections: prose, DataTable, Timeline, CTABox, StatCallout, ... */}
      </ContentPage>
    </>
  );
}
```

The 10 placeholder pages currently render only `<ContentPage><p>Detailed guide coming soon...</p></ContentPage>`. The work is to replace that body with real content sections + add `openGraph.images` + add `JsonLd`, keeping the pattern above.

## Validation rules (from spec)

- Get Matched: zod schema validates each step before advance (FR-008); required fields blocked with friendly errors.
- Content: no "coming soon"/placeholder text on any navigable page (FR-001/SC-001).
- Metadata: every public page has unique title + 150–160 char description + canonical + OG image (FR-013..015/SC-003).
- Build: `next build`, `tsc --noEmit`, `eslint .` all exit zero (FR-029..031/SC-008).

## State transitions (Lead)

```text
[in-progress] --submit--> [submitting] --2xx--> [submitted] --persist--> [retained]
                              |
                              +--non-2xx/network--> [error] --retry--> [submitting]
```

No server-side state. `retained` is the terminal client-side state (read on thank-you page reload).