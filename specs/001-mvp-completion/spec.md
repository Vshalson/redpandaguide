# Feature Specification: Red Panda Guide MVP Completion

**Feature Branch**: `001-mvp-completion`

**Created**: 2026-07-04

**Status**: Draft

**Input**: User description: "Complete the Red Panda Guide MVP site — all content pages, shared components, Get Matched lead form, SEO, a11y, and assets — so the site is ready to ship to prospective students deciding where to study Chinese in China."

## Clarifications

### Session 2026-07-04

- Q: Where should a Get Matched submission go so the team can act on it? → A: Form-backend service (client-side POST to a third-party form backend such as Formspree/Getform/Netlify Forms; the site stays static with no server runtime on our side, and the team receives leads by email).
- Q: Is analytics/traffic tracking in scope for the MVP, and if so which kind? → A: Privacy-friendly analytics — a lightweight, cookieless, privacy-friendly analytics script (e.g. Plausible/Fathom/Umami) loaded client-side. No cookies, no PII, no consent banner required; aligns with the constitution's trust and international-first principles and keeps the site static.
- Q: How should the city/blog photography (and OG images) be sourced for the MVP? → A: AI-generated imagery. All hero/feature imagery is generated with an AI image model and committed as static assets. To protect the trust principle (II), AI city imagery MUST be atmospheric/illustrative (street, campus, classroom scenes) and MUST NOT depict identifiable specific real landmarks inaccurately or be presented as documentary photographs of exact locations.
- Q: How should the 10 'coming soon' placeholder pages be authored? → A: Agent-authored from public knowledge. The agent writes all 10 pages from scratch, synthesizing established public knowledge about HSK levels, studying in China, budgets, visas, etc., in the constitution's voice. No fabricated personal anecdotes, no fake citations, no invented statistics — numbers must be real and verifiable or clearly marked as estimates.
- Q: How should the Get Matched form handle the privacy notice for the data it collects? → A: Brief inline privacy note. A short, friendly one-line privacy note appears near the form's submit button (e.g. 'We use your answers only to suggest schools. We never sell your data.'). Honors the no-creepiness principle (VII) and trust (II) without a full legal page.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Read a Complete Guide Library (Priority: P1)

A prospective international student lands on redpandaguide.com (Red Panda Guide) to research studying Chinese in China. They browse from the navigation across five content pillars — Cities, Visa Guide, Learn Chinese, Study in China, and the HSK Guide — and read every linked page. Every page delivers real, honest, detailed content: prose, tables, callouts, timelines, and actionable advice. No page shows "coming soon" or placeholder copy. The student leaves each page knowing something concrete they did not know before (a number, a step, a red flag, a recommendation).

**Why this priority**: Content is the product (Constitution Principle VI). The site exists to help students decide where to study in China; a "coming soon" page fails that mission outright. Ten pages currently display placeholder copy and must be completed before the site can ship. This is the single largest gap between the current state and a shippable MVP.

**Independent Test**: Open every navigation link from the homepage. Confirm each resolves to a page with substantive content (prose + at least one structured element such as a table, timeline, callout, or list). No page renders "coming soon", "detailed guide coming soon", or equivalent placeholder text.

**Acceptance Scenarios**:

1. **Given** a visitor on the homepage, **When** they open the HSK Guide and click into each of its five sub-pages (What is HSK, HSK Levels Explained, How to Prepare, HSK and Visas, Career Opportunities), **Then** each sub-page renders a complete guide with real content — no "coming soon" text.
2. **Given** a visitor on the homepage, **When** they open Study in China and click into each of its five sub-pages (Budget Guide, How to Find a School, Immersion Advantage, Online vs in China, Tuition Costs), **Then** each sub-page renders a complete guide with real content — no "coming soon" text.
3. **Given** a visitor reading any completed guide, **When** they finish the page, **Then** they can name at least one concrete fact, number, or action they learned from it.
4. **Given** a visitor on any content page, **When** they reach the end, **Then** a relevant call-to-action guides them to a logical next step (another guide, the Get Matched form, or a city comparison).

---

### User Story 2 - Get Matched to a School (Priority: P2)

A prospective student who is not sure which city or school fits them opens the Get Matched page. They progress through a multi-step form (About You, Goal, Preference, Details, Review), selecting answers via card-style inputs and typing free-text details. The form validates each step, blocks invalid or incomplete submissions with clear, friendly error messages, and lets them go back without losing data. On submit, they see a success/celebration state, and their submission is persisted so it can be retrieved or forwarded. The form never feels extractive or creepy (Constitution Principle VII).

**Why this priority**: Get Matched is the only conversion path and the revenue mechanism (school referrals). It must work end-to-end for the site to have business value. The form is already substantially built; this story guarantees it is correct, validated, accessible, and recoverable.

**Independent Test**: Walk the full Get Matched flow as a new visitor — complete every step, trigger at least one validation error, go back and change an earlier answer, submit, and confirm the success state. Reload the thank-you page and confirm the submission is still retrievable from session storage.

**Acceptance Scenarios**:

1. **Given** a visitor on the Get Matched page, **When** they advance through all steps entering valid data, **Then** they reach the Review step, submit, and see a success state.
2. **Given** a visitor on any step, **When** they attempt to advance without satisfying that step's required inputs, **Then** a clear, friendly error message identifies what is missing and the step does not advance.
3. **Given** a visitor on step 3 who has already filled steps 1 and 2, **When** they go back to step 1 and change an answer, **Then** steps 2 and 3 retain their prior answers (no data loss on back-navigation).
4. **Given** a visitor who has submitted the form, **When** the form-backend accepts the submission, **Then** they see the success state and thank-you page, and their submission details remain retrievable on reload (persisted client-side).
5. **Given** a visitor using only the keyboard, **When** they tab through the form, **Then** every input, card-select, and button is operable with a visible focus ring and logical tab order.

---

### User Story 3 - Be Found via Search and Social (Priority: P3)

A prospective student searches Google for terms like "X2 visa China documents" or "cost of living Foshan student" and finds the relevant Red Panda Guide page. When the page is shared on social media or messaging apps, a branded 1200×630 preview image, a unique title, and a unique meta description render correctly. Search engines see canonical URLs, structured data, and a complete sitemap so every page is indexable.

**Why this priority**: The audience is international and arrives via search and shared links (Constitution Principles III and V). Without unique metadata, canonicals, structured data, OG images, and a complete sitemap, the content built in P1 is invisible to the people it is meant to serve.

**Independent Test**: For a sample of pages across all five pillars, view the rendered `<head>` and confirm a unique title, a unique 150–160 char meta description, a canonical URL, an OG image reference, and JSON-LD structured data. Confirm the sitemap lists every public route.

**Acceptance Scenarios**:

1. **Given** any public content page, **When** its HTML is inspected, **Then** it has a unique `<title>`, a unique meta description between 150 and 160 characters, and a `<link rel="canonical">`.
2. **Given** any public content page, **When** it is shared on a social platform, **Then** a 1200×630 OG image, title, and description render in the link preview.
3. **Given** the sitemap, **When** it is fetched, **Then** it lists every public route on the site (all content pages, hub pages, the Get Matched page, and the blog).
4. **Given** any content guide page (city, visa, HSK, study-in-china, blog) or the FAQ page, **When** a search engine crawls it, **Then** it finds JSON-LD structured data appropriate to the page type (Article, BreadcrumbList, FAQPage, or WebSite).
5. **Given** robots.txt, **When** it is fetched, **Then** it allows all public pages and points to the sitemap.

---

### User Story 4 - Trust the Visual Identity (Priority: P4)

A student — and the parent they share the site with — sees on-brand illustrative imagery of Chinese cities, classrooms, and street life, a proper logo and wordmark, and a simplified favicon. The site no longer relies on gradients or placeholder shapes where imagery should be. The visual identity (terra accent, warm neutrals, Instrument Serif / Satoshi / Inter typography, Rusty the Red Panda mascot) is consistent across every page so the site feels professional, warm, and trustworthy (Constitution Principles I and IV).

**Why this priority**: Parents pay the bills and need to trust the brand (Principle IV). Placeholder visuals undercut credibility for the audience most hesitant to send their child to China. This story converts a functional site into a trustworthy one.

**Independent Test**: Open the homepage, a city guide, and a blog article. Confirm each displays on-brand illustrative imagery (not a gradient placeholder) where imagery is expected, a consistent logo/wordmark in the header, and the favicon in the browser tab.

**Acceptance Scenarios**:

1. **Given** the homepage hero, **When** it loads, **Then** it displays on-brand illustrative imagery (an atmospheric Chinese city street, campus, or classroom scene) — not a CSS gradient placeholder.
2. **Given** any city guide, **When** it loads, **Then** it displays an on-brand illustrative hero image evoking that city's atmosphere — not a gradient placeholder.
3. **Given** any blog article, **When** it loads, **Then** it displays an on-brand illustrative feature image as its header.
4. **Given** the browser tab for any page, **When** it loads, **Then** a simplified 学-stroke favicon is visible.
5. **Given** the site header on any page, **When** it loads, **Then** a proper logo (学 mark + wordmark) renders consistently.

---

### User Story 5 - Access the Site Regardless of Ability or Device (Priority: P5)

A student using a keyboard, a screen reader, a slow connection, or a device with `prefers-reduced-motion` enabled can navigate every page, complete the Get Matched form, and read every guide without barriers. Focus rings are visible. Touch targets are at least 44×44px. Form inputs have visible labels. Dynamic content (form step changes, errors, success) is announced to assistive technology. Animations respect reduced-motion. The site loads fast on slow global connections because it is a static export with optimized images (Constitution Principles III and V).

**Why this priority**: The audience is international with varying devices, connections, and abilities (Principle III). Accessibility is a constitutional development standard, not a nice-to-have. A site that excludes a screen-reader user or a low-bandwidth user fails the mission.

**Independent Test**: Navigate the homepage, one city guide, and the full Get Matched flow using only the keyboard. Enable `prefers-reduced-motion` and re-test. Run a screen-reader pass over the Get Matched form and confirm step changes, errors, and success are announced.

**Acceptance Scenarios**:

1. **Given** a keyboard-only user, **When** they tab through the homepage, navigation, and a content page, **Then** every interactive element is reachable in a logical order with a visible 2px focus ring at 3px offset.
2. **Given** a user with `prefers-reduced-motion` enabled, **When** they navigate any page, **Then** all animations are suppressed or reduced to non-distracting transitions.
3. **Given** a screen-reader user on the Get Matched form, **When** a step changes, an error appears, or submission succeeds, **Then** the change is announced via an appropriate ARIA live region.
4. **Given** any interactive element, **When** it is measured, **Then** its hit area is at least 44×44px.
5. **Given** any form input, **When** it renders, **Then** it has a visible associated `<label>`.

---

### User Story 6 - Ship a Clean, Fast, Static Build (Priority: P6)

The team can confidently ship the site. The production build succeeds, TypeScript strict mode passes with zero errors, ESLint passes with zero errors, and the static export produces pre-rendered HTML for every route with no runtime API calls. The site loads fast on slow connections because every page is static HTML with optimized images.

**Why this priority**: The constitution mandates a static, fast site with no server runtime (Principles V and VIII). A build that fails or a type error that slips through blocks release. This story is the shipping gate.

**Independent Test**: Run `next build`, `tsc --noEmit`, and `eslint .` from a clean checkout. Confirm all three exit zero. Confirm the build output is a static export (no server runtime).

**Acceptance Scenarios**:

1. **Given** the project on a clean checkout, **When** `next build` runs, **Then** it completes successfully and emits a static export for all public routes.
2. **Given** the project, **When** `tsc --noEmit` runs, **Then** it exits zero with no type errors.
3. **Given** the project, **When** `eslint .` runs, **Then** it exits zero with no lint errors.
4. **Given** the built site, **When** any page is requested, **Then** it is served as pre-rendered HTML with no request-time API call.

---

### Edge Cases

- **International visitor on a slow connection**: every page is static HTML with optimized images; no page blocks on a runtime fetch. Verify load on a throttled connection.
- **Visitor who abandons the Get Matched form mid-way and returns later**: the in-progress submission is retained in session storage so they can resume without re-entering data.
- **Visitor who submits the form twice**: the second submission is either prevented or gracefully handled without creating a duplicate success state or erroring.
- **Form-backend rejection or outage**: if the third-party form backend rejects or is unreachable, the visitor sees a clear retry error (not a silent success), their entered data is preserved so they can retry, and the team is alerted (e.g. via the form backend's own failure notification).
- **Visitor on a page whose photography asset is missing or fails to load**: a graceful fallback (alt text, background color) renders — never a broken-image icon or a layout collapse.
- **Visitor sharing a deep link (e.g. /visa-guide/x2-visa/documents/)**: the canonical URL and OG metadata are correct for that exact deep page, not a generic site-wide fallback.
- **Screen reader encountering the journey flow or timeline**: the visual structure is conveyed semantically (list/region roles), not only by visual layout.
- **Search engine crawling a page that does not yet have an OG image**: the page still indexes via its title, description, and canonical; the missing OG image does not block indexing.
- **Visitor with JavaScript disabled**: core content on static pages is readable in the pre-rendered HTML; interactive flourishes (scroll spy, hover tilt) degrade gracefully.

## Requirements *(mandatory)*

### Functional Requirements

#### Content
- **FR-001**: The site MUST publish complete, real content on every page linked from the primary navigation — no "coming soon", placeholder, or stub copy on any navigable page.
- **FR-002**: The HSK Guide section MUST contain complete guides for: What is HSK, HSK Levels Explained, How to Prepare, HSK and Visas, and Career Opportunities.
- **FR-003**: The Study in China section MUST contain complete guides for: Budget Guide, How to Find a School, Immersion Advantage, Online vs in China, and Tuition Costs.
- **FR-004**: Each city guide MUST present the six-section structure: Vibe, Cost of Living, Language Schools, Visa Processing, Ease of Life, and Bottom Line, plus a city comparison strip.
- **FR-005**: Each completed guide MUST end with a relevant next-step call-to-action guiding the reader to a logical destination.
- **FR-006**: Content MUST be honest and independent — no school receives favorable coverage because of a referral relationship (Constitution Principle II).
- **FR-006a**: The 10 placeholder pages MUST be authored from established public knowledge in the constitution's voice. Content MUST NOT include fabricated personal anecdotes, invented statistics, or fake citations. Any specific number MUST be real and verifiable, or clearly marked as an estimate. General factual claims (e.g. HSK level structure, visa types) MUST reflect current, accurate public information.

#### Get Matched Lead Capture
- **FR-007**: The Get Matched form MUST present a multi-step flow with discrete steps: About You, Goal, Preference, Details, and Review.
- **FR-008**: The form MUST validate each step before advancing and MUST display clear, friendly, non-judgmental error messages for invalid or missing input.
- **FR-009**: The form MUST allow back-navigation between steps without losing previously entered data.
- **FR-010**: On successful submission, the form MUST show a success/celebration state and a dedicated thank-you page.
- **FR-011**: On submit, the form MUST send the submission via a client-side POST to a third-party form-backend service (e.g. Formspree/Getform/Netlify Forms) so the team receives the lead by email; the submission MUST also be persisted client-side so it survives a reload of the thank-you page. This keeps the site static with no server runtime on our side (Constitution Principle V).
- **FR-011a**: If the form-backend rejects the submission or is unreachable, the form MUST show a clear, friendly retry error (never a silent success) and MUST preserve the visitor's entered data for retry.
- **FR-012**: The form MUST NOT require account creation or signup to read any content on the site (Constitution Principle VII — no forced signups).
- **FR-012a**: The Get Matched form MUST display a brief, friendly, one-line privacy note near the submit button stating how the visitor's answers are used (e.g. school matching only) and that their data is never sold. No dedicated privacy page is required for the MVP (Constitution Principles II and VII).

#### SEO and Social
- **FR-013**: Every public page MUST have a unique `<title>` and a unique meta description between 150 and 160 characters.
- **FR-014**: Every public page MUST declare a canonical URL.
- **FR-015**: Every public page MUST reference a 1200×630 Open Graph image.
- **FR-016**: The site MUST provide a sitemap listing every public route.
- **FR-017**: The site MUST provide a robots.txt that permits indexing of public pages and references the sitemap.
- **FR-018**: All content guide pages — city guides, visa guides, HSK guides, study-in-china guides, blog articles, and the FAQ — MUST include JSON-LD structured data appropriate to their type (Article, BreadcrumbList, FAQPage, WebSite).

#### Visual Identity and Assets
- **FR-019**: The homepage and each city guide MUST display on-brand illustrative imagery (AI-generated, atmospheric, evoking the city) — not gradient placeholders — in their hero region.
- **FR-019a**: AI-generated city imagery MUST be atmospheric/illustrative and MUST NOT depict identifiable specific real landmarks inaccurately or be presented as documentary photographs of exact locations, to protect trust (Constitution Principle II). Where a real, verifiable landmark is shown, it MUST be accurate for that city.
- **FR-020**: Each blog article MUST display an on-brand AI-generated illustrative feature image as its header.
- **FR-021**: The site MUST render a 学 mark + wordmark logo consistently in the header.
- **FR-022**: The site MUST render a simplified 学-stroke favicon in the browser tab.
- **FR-023**: The visual identity (terra accent, warm neutrals, Instrument Serif / Satoshi / Inter typography, Rusty the Red Panda) MUST be consistent across every page.

#### Accessibility
- **FR-024**: Every interactive element MUST be operable by keyboard with a visible 2px focus ring at 3px offset and a logical tab order.
- **FR-025**: Every interactive element MUST have a hit area of at least 44×44px.
- **FR-026**: Every form input MUST have a visible associated label.
- **FR-027**: Dynamic content changes (form step transitions, validation errors, submission success) MUST be announced to assistive technology via appropriate ARIA live regions.
- **FR-028**: All animations MUST respect `prefers-reduced-motion` by suppressing or reducing motion.

#### Analytics & Privacy
- **FR-034**: The site MUST load a lightweight, cookieless, privacy-friendly analytics script (e.g. Plausible/Fathom/Umami) client-side on every public page so the team can measure traffic and content performance.
- **FR-035**: The analytics setup MUST NOT use cookies or collect personally identifiable information, and MUST NOT require a consent banner (Constitution Principles II and III — trust and international-first).

#### Build and Performance
- **FR-029**: The production build (`next build`) MUST succeed and emit a static export for all public routes.
- **FR-030**: `tsc --noEmit` MUST pass with zero type errors.
- **FR-031**: `eslint .` MUST pass with zero lint errors.
- **FR-032**: No page MUST make a request-time API call; every page MUST be pre-rendered HTML (Constitution Principle V).
- **FR-033**: Images MUST be optimized for fast loading on slow global connections.

### Key Entities *(include if feature involves data)*

- **City**: One of eight guide cities (Beijing, Shanghai, Guangzhou, Shenzhen, Chengdu, Foshan, Kunming, Zhuhai). Attributes: name, tagline, vibe prose, cost-of-living table, language schools list, visa processing notes, ease-of-life ratings, bottom-line summary, hero photograph, comparison relationships to other cities.
- **Visa Guide**: A guide page in the visa pillar. Types: X1 visa (with sub-pages Requirements, Application Process, Timeline, Documents), X2 visa (with sub-pages Requirements, Application Process, Timeline, Documents, Fees), X1 vs X2 comparison, Visa Extension in China, Physical Examination, Rejection, Cover Letter. Attributes: prose, timelines, document checklists, fee tables, warning callouts.
- **HSK Guide**: A guide page in the HSK pillar. Sub-pages: What is HSK, HSK Levels Explained, How to Prepare, HSK and Visas, Career Opportunities. Attributes: prose, level tables, preparation advice, visa linkage, career outcomes.
- **Study in China Guide**: A guide page in the study-in-china pillar. Sub-pages: Budget Guide, How to Find a School, Immersion Advantage, Online vs in China, Tuition Costs. Attributes: prose, budget tables, school-finding steps, comparison callouts.
- **Blog Article**: A long-form personal-experience post. Attributes: title, feature image, author byline, pull quotes, table of contents, reading experience, related-articles and CTA at end. Current articles: Cost of Living Foshan, Guangzhou vs Chengdu, HSK 4 in 8 Months, What I Wish I Knew (X2 Visa).
- **Lead (Get Matched Submission)**: A prospective student's form submission. Attributes: about-you identity, goal, preference, free-text details, review confirmation, submission timestamp. Lifecycle: in-progress (client-side) → submitted (POST to form-backend service) → success state + thank-you page → retained (client-side persistence on reload). Failure path: form-backend rejection/outage → retry error with data preserved.
- **FAQ**: A question-and-answer entry on the FAQ page. Attributes: question, answer, category.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of pages linked from the primary navigation render complete, real content with zero "coming soon" or placeholder occurrences.
- **SC-002**: A first-time visitor can complete the full Get Matched form (all steps) and reach the success state in under 5 minutes.
- **SC-003**: 100% of public pages have a unique title, a unique 150–160 character meta description, a canonical URL, and an OG image reference.
- **SC-004**: The sitemap lists 100% of public routes (target: all 54+ content, hub, and utility pages).
- **SC-005**: Every page expected to display imagery (homepage hero, 8 city heroes, 4 blog feature images) displays an on-brand illustrative image — zero gradient placeholders in those slots.
- **SC-006**: A keyboard-only user can navigate from the homepage to any content page, through the full Get Matched flow, and to the thank-you page without encountering an unreachable or unfocusable element.
- **SC-007**: With `prefers-reduced-motion` enabled, no page exhibits distracting motion (all animations suppressed or reduced).
- **SC-008**: `next build`, `tsc --noEmit`, and `eslint .` all exit zero on a clean checkout.
- **SC-009**: The largest content page loads its hero/feature image and primary text on a throttled slow connection in under 3 seconds.
- **SC-010**: A prospective student reading any single completed guide can state, immediately after reading, at least one concrete fact, number, or action they learned — validated by review against the guide's content.

## Assumptions

- The target audience is prospective international students (and their parents) researching studying Chinese in China; they arrive primarily via search engines and shared links, on a range of devices and connection speeds.
- The site is a static export with no server runtime and no request-time API calls on our side (Constitution Principle V). Get Matched submissions are sent via a client-side POST to a third-party form-backend service (e.g. Formspree/Getform/Netlify Forms) which emails the team — no self-hosted backend or email delivery is in scope. Submissions are also persisted client-side so they survive a thank-you page reload.
- The eight city guides, four blog articles, visa guide deep pages, FAQ, and hub pages already have real content and are out of scope for new content authoring (they may receive polish but are not "coming soon").
- All hero/feature imagery is AI-generated and committed as static assets under `public/images/`; no runtime image generation, external CDN, or licensed stock is in scope. AI city imagery is atmospheric/illustrative and never presented as documentary photographs of exact, verifiable locations (trust guardrail, Constitution Principle II).
- OG images are pre-generated static 1200×630 branded assets committed under `public/og/`; they are brand templates (logo + wordmark + title), not photographic, and no dynamic OG image route is in scope (consistent with the no-runtime constraint).
- The constitution's tech stack (Next.js 16 static export, React 19, TypeScript, Tailwind v4, Framer Motion) is fixed and will not change during this feature.
- Content tone and voice follow the constitution: simple words, short sentences, no idioms, honest and independent (no paid placement). The 10 placeholder pages are agent-authored from established public knowledge — no fabricated anecdotes, invented statistics, or fake citations; specific numbers are real and verifiable or clearly marked as estimates.
- The brand mascot (Rusty the Red Panda) and visual identity are already defined in the constitution and will not be redesigned in this feature.
- Analytics uses a cookieless, privacy-friendly hosted script (Plausible/Fathom/Umami); it loads client-side via a single script tag, sets no cookies, collects no PII, and requires no consent banner.