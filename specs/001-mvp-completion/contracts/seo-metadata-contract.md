# Contract: Per-page SEO metadata

**Branch**: `001-mvp-completion` | **Date**: 2026-07-04

Every public page MUST export a Next.js `Metadata` object and render a `JsonLd` block. This contract defines the required shape so all pages are consistent and indexable (FR-013..018, SC-003/004).

## `metadata` export (every public page)

```ts
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/<route>/" },     // FR-014, unique per page, trailing slash
  title: "<unique page title>",               // FR-013, unique
  description: "<150–160 char unique description>", // FR-013
  openGraph: {
    title: "<page title>",                    // defaults from metadata.title if omitted
    description: "<page description>",        // defaults from metadata.description
    url: "https://redpandaguide.com/<route>/",
    images: [{ url: "/og/<route>.png", width: 1200, height: 630 }], // FR-015
    type: "article",                          // "website" for homepage
  },
  twitter: { card: "summary_large_image" },   // inherited from root; repeat per page is fine
};
```

- **Canonical**: trailing slash, matches the route. The root layout already sets default OG/twitter; pages override with per-page title/description/image.
- **Description**: 150–160 chars, unique across the site (SC-003). Validate with a quick grep for duplicates during the SEO sweep.
- **OG image**: 1200×630, pre-generated static asset under `public/og/` (R4). For pages without a bespoke OG image yet, fall back to a pillar-level or site-default OG image — but every page MUST reference one (FR-015).

## `JsonLd` block (content pages)

Render one or more `<JsonLd data={...} />` blocks (from `src/components/json-ld.tsx`) in the page body.

| Page type | `@type` | Notes |
| --- | --- | --- |
| Homepage | `WebSite` | exists; keep |
| Blog article | `Article` | exists; keep — author from `site.author` |
| FAQ | `FAQPage` | exists; keep |
| City guide | `Article` + `BreadcrumbList` | **add** (R7) |
| Visa/HSK/Study-in-China guide | `Article` + `BreadcrumbList` | **add** (R7) |
| Get Matched / thank-you | (none required) | not indexable content |

`Article` fields to include: `@context`, `@type`, `headline`, `description`, `author` (`{ "@type": "Person", "name": site.author.name }`), `publisher` (`{ "@type": "Organization", "name": site.name }`), `mainEntityOfPage` (canonical URL), `image` (OG image URL).

`BreadcrumbList` fields: `@context`, `@type`, `itemListElement` (array of `{ "@type": "ListItem", "position", "name", "item" }` matching the page's `breadcrumbs` prop).

## Sitemap & robots

- `src/app/sitemap.ts` already lists 54 public routes — verify it stays in sync if any route is added (none planned). The thank-you page is intentionally excluded (not indexable).
- `src/app/robots.ts` allows all + references the sitemap — already correct.

## Site-wide defaults (root layout — already in place)

- `metadata.title.default` + `template` (`%s — Red Panda Guide`)
- `metadata.openGraph.siteName`, `locale`
- `metadata.twitter.card = "summary_large_image"`
- `metadata.icons.icon = "/favicon.svg"`

Do not duplicate these in page metadata; only override page-specific fields.