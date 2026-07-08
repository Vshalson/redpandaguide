# 🎨 Image Generation Checklist

> **Tool**: Gemini (nano banana / Imagen) · **Site**: redpandaguide.com
> **Total**: 22 images (13 illustrated + 9 OG) · **Time**: ~45–90 min
> Mark each item `[x]` as you complete it.

---

## 📋 Before You Start — Read This

### Style rules (paste into every prompt)

```
Warm illustrated storybook digital painting, soft painterly brush strokes,
gentle gradients. NOT photorealistic. NOT 3D render. NOT flat vector.
NOT anime/manga. Friendly, inviting, trustworthy editorial illustration.
Terra-cotta (#c4622d), parchment (#f5f2ec), cream (#faf8f3), charcoal
(#1e1c17) palette with teal (#01696f) accents. Soft warm golden-hour
light, diffused, no harsh shadows. Bottom 15% clean negative space
(parchment-toned, no detail) for caption overlay. No text, no logos,
no watermarks, no real identifiable landmarks, no photorealistic faces.
High detail, professional editorial illustration quality.
```

### Rusty the Red Panda (in every illustrated image)

```
A small round friendly red panda character: ginger/terra-cotta fur,
cream face mask, big dark eyes with white catchlights, small dark nose,
bushy striped tail, triangular pointed ears (ginger outer / cream inner).
Round, plump, soft — stylized character, not realistic anatomy.
~10–15% of the frame, positioned naturally in the scene.
If the model struggles: add "round cute stylized red panda mascot character".
```

### Trust caption (NOT in the image)

The "No school affiliation · No agency sponsorship · Updated 2026" line is
an **HTML overlay** I render on top of the image's bottom negative space.
**You**: leave the bottom 15% clean (parchment-toned, no objects, no detail).
**Me**: I wire the `TrustCaption` component over it after you place the files.

### Dimensions & format

| Type | Dimensions | Format | Max size |
|------|-----------|--------|----------|
| Homepage hero | 1920×1080 | JPG | 300KB |
| City/blog heroes | 1600×900 | JPG | 300KB |
| OG templates | 1200×630 | PNG | 200KB |

---

## ✅ Part 1 — Homepage Hero (1 image)

- [ ] **IMG-01 · Homepage Hero**
  - **File**: `public/images/hero-home.jpg`
  - **Size**: 1920×1080px
  - **Placement**: Homepage `/` — full-viewport hero behind the headline
  - **Rusty**: Sitting on a doorstep, waving hello
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes, gentle gradients. A narrow Chinese city street at golden hour: hanging red lanterns strung between buildings, low-rise shopfronts with soft-blurred Chinese signage, warm light spilling from doorways, a few distant figures walking with backpacks. The street recedes into a soft hazy background. A small round friendly red panda character (ginger fur, cream face mask, big eyes, bushy striped tail) sits on a doorstep near the lower left, waving one paw hello. Soft warm golden-hour light, diffused, no harsh shadows. Terra-cotta, parchment, cream, charcoal palette with subtle teal accents. Wide establishing shot with depth, bottom 15% clean negative space (parchment-toned, no detail). No text, no logos, no watermarks, no real identifiable landmarks, no photorealistic style, no 3D render, no anime. High detail, professional editorial illustration quality.
```

---

## ✅ Part 2 — City Hero Banners (8 images)

> Each city gets a scene that matches its personality. Rusty does something different in each.

- [ ] **IMG-02 · Beijing**
  - **File**: `public/images/cities/beijing.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/cities/beijing/` hero banner
  - **Vibe**: Historic, austere, cold winters
  - **Rusty**: Peeking from behind a grey brick corner, wearing a tiny scarf
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. An old Beijing-style hutong alley in soft overcast winter light: grey brick walls with faded character signage, a steaming street-food cart, bare trees with a dusting of snow, a bicycle leaning against a wall. A small round friendly red panda character (ginger fur, cream face, big eyes) peeks from behind a grey brick corner wearing a tiny knitted scarf, looking curious. Soft diffused cool-warm light, no harsh shadows. Terra-cotta, parchment, grey-cream, charcoal palette with warm accents. Wide shot with depth, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks (no Forbidden City, no Tiananmen), no photorealistic style, no 3D, no anime. High detail, professional editorial illustration.
```

- [ ] **IMG-03 · Shanghai**
  - **File**: `public/images/cities/shanghai.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/cities/shanghai/` hero banner
  - **Vibe**: International, elegant, expensive
  - **Rusty**: Riding a bicycle with a basket of books, confident
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. A tree-lined Shanghai-style French Concession street at golden hour: plane trees with dappled light, low cafe storefronts with awnings, a vintage bicycle parked on the curb, soft hazy modern towers far in the background (blurred, unidentifiable). A small round friendly red panda character (ginger fur, cream face, big eyes) rides a bicycle carrying a basket of books, looking confident. Soft warm golden-hour light, diffused. Terra-cotta, parchment, cream, charcoal palette with teal accents. Wide shot with depth, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks (no Oriental Pearl Tower, no Shanghai Tower), no photorealistic, no 3D, no anime. High detail, professional editorial illustration.
```

- [ ] **IMG-04 · Guangzhou**
  - **File**: `public/images/cities/guangzhou.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/cities/guangzhou/` hero banner
  - **Vibe**: Humid, authentic, food paradise
  - **Rusty**: Eating a bun with chopsticks at a dumpling stall, delighted
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. A humid Guangzhou evening street scene: banyan-tree-lined sidewalk with hanging laundry, steam rising from a dumpling stall, warm glow from street-food carts, a wet-market entrance in the background. A small round friendly red panda character (ginger fur, cream face, big eyes) sits on a stool at the stall eating a steamed bun with chopsticks, delighted expression. Soft warm evening light, steam catching the glow. Terra-cotta, parchment, cream, charcoal palette. Wide shot with depth, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks (no Canton Tower), no photorealistic, no 3D, no anime. High detail, professional editorial illustration.
```

- [ ] **IMG-05 · Shenzhen**
  - **File**: `public/images/cities/shenzhen.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/cities/shenzhen/` hero banner
  - **Vibe**: Modern, tech hub, green
  - **Rusty**: Tapping a laptop on a park bench, focused
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. A modern Shenzhen-style boulevard at golden hour: wide sidewalk with lush greenery, e-bikes parked, a sleek low-rise coffee shop with outdoor seating, soft blurred modern towers in the far background (unidentifiable). A small round friendly red panda character (ginger fur, cream face, big eyes) sits on a park bench tapping a laptop, focused expression. Soft warm golden-hour light. Terra-cotta, parchment, cream, charcoal palette with teal accents. Wide shot with depth, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks (no Ping An Tower), no photorealistic, no 3D, no anime. High detail, professional editorial illustration.
```

- [ ] **IMG-06 · Chengdu**
  - **File**: `public/images/cities/chengdu.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/cities/chengdu/` hero banner
  - **Vibe**: Relaxed, slow, misty
  - **Rusty**: Sipping tea from a gaiwan in a teahouse, content
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. A relaxed Chengdu-style teahouse scene: bamboo chairs and tables in a park, hanging lanterns, soft misty light, a low wall with creeping plants. A small round friendly red panda character (ginger fur, cream face, big eyes) sits cross-legged in a bamboo chair sipping tea from a gaiwan (lidded teacup), content and unhurried expression. Soft misty warm light, gentle and slow. Terra-cotta, parchment, cream, charcoal palette with mossy green accents. Wide shot with depth, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks, no photorealistic, no 3D, no anime. High detail, professional editorial illustration.
```

- [ ] **IMG-07 · Foshan**
  - **File**: `public/images/cities/foshan.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/cities/foshan/` hero banner
  - **Vibe**: Quiet, local, martial arts heritage
  - **Rusty**: Standing in a martial arts horse stance, determined but cute
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. A quiet Foshan-style old street: canal-side with low stone bridges, a small noodle shop with steam, an old wooden doorway with faded characters, soft afternoon light. A small round friendly red panda character (ginger fur, cream face, big eyes) stands in a martial arts horse stance, determined but adorable expression. Soft warm afternoon light, quiet and peaceful. Terra-cotta, parchment, cream, charcoal palette. Wide shot with depth, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks, no photorealistic, no 3D, no anime. High detail, professional editorial illustration.
```

- [ ] **IMG-08 · Kunming**
  - **File**: `public/images/cities/kunming.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/cities/kunming/` hero banner
  - **Vibe**: Spring city, floral, laid-back
  - **Rusty**: Holding a bouquet at a flower market, beaming
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. A mild Kunming-style flower-market street: buckets of colorful flowers lining the sidewalk, blue sky, distant green hills, soft warm sunlight. A small round friendly red panda character (ginger fur, cream face, big eyes) holds a bouquet of flowers from a market stall, beaming with joy. Soft warm spring sunlight, gentle and fresh. Terra-cotta, parchment, cream, charcoal palette with floral color accents. Wide shot with depth, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks, no photorealistic, no 3D, no anime. High detail, professional editorial illustration.
```

- [ ] **IMG-09 · Zhuhai**
  - **File**: `public/images/cities/zhuhai.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/cities/zhuhai/` hero banner
  - **Vibe**: Coastal, breezy, near Macau
  - **Rusty**: Flying a kite on a seaside promenade, joyful
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. A coastal Zhuhai-style seaside promenade at sunset: palm trees, a stone railing, small fishing boats on calm water, soft warm sunset light over the sea. A small round friendly red panda character (ginger fur, cream face, big eyes) flies a kite on the promenade, joyful and carefree expression. Soft warm sunset light, breezy and calm. Terra-cotta, parchment, cream, charcoal palette with soft blue sea accents. Wide shot with depth, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks, no photorealistic, no 3D, no anime. High detail, professional editorial illustration.
```

---

## ✅ Part 3 — Blog Feature Images (4 images)

> Each blog article has a feature image at the top. Rusty matches the article's mood.

- [ ] **IMG-10 · Cost of Living in Foshan**
  - **File**: `public/images/blog/cost-of-living-foshan.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/blog/cost-of-living-foshan/` article header
  - **Rusty**: Counting coins beside a bowl of noodles, focused and frugal
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. A student budgeting scene at a small Foshan noodle stall: a worn wooden table with a bowl of noodles, scattered coins and a handwritten receipt, a cup of tea, soft afternoon light through a window. A small round friendly red panda character (ginger fur, cream face, big eyes) counts coins beside the bowl, focused and frugal expression. Soft warm afternoon light. Terra-cotta, parchment, cream, charcoal palette. Medium shot with shallow depth, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks, no photorealistic, no 3D, no anime. High detail, professional editorial illustration.
```

- [ ] **IMG-11 · Guangzhou vs Chengdu**
  - **File**: `public/images/blog/guangzhou-vs-chengdu.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/blog/guangzhou-vs-chengdu/` article header
  - **Rusty**: Standing at a split between two city scenes, looking both ways
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. A split scene divided by a soft diagonal: left half a humid Guangzhou dumpling-stall evening with steam and lanterns, right half a misty Chengdu teahouse afternoon with bamboo and tea. A small round friendly red panda character (ginger fur, cream face, big eyes) stands at the divide looking both ways, curious and torn. Soft warm light on both sides, blended at the seam. Terra-cotta, parchment, cream, charcoal palette. Wide split composition, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks, no photorealistic, no 3D, no anime. High detail, professional editorial illustration.
```

- [ ] **IMG-12 · HSK 4 in 8 Months**
  - **File**: `public/images/blog/hsk-4-eight-months.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/blog/hsk-4-eight-months/` article header
  - **Rusty**: Holding a flashcard and cheering, surrounded by study materials
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. A student's study desk by a window: stacked textbooks, scattered flashcards with blurred characters, a cup of tea, a wall calendar with crossed-off days, soft morning light. A small round friendly red panda character (ginger fur, cream face, big eyes) holds a flashcard triumphantly and cheers, surrounded by the study materials. Soft warm morning light, hopeful and determined mood. Terra-cotta, parchment, cream, charcoal palette with teal accents. Medium shot, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks, no photorealistic, no 3D, no anime. High detail, professional editorial illustration.
```

- [ ] **IMG-13 · What I Wish I Knew (X2 Visa)**
  - **File**: `public/images/blog/what-i-wish-i-knew-x2-visa.jpg`
  - **Size**: 1600×900px
  - **Placement**: `/blog/what-i-wish-i-knew-x2-visa/` article header
  - **Rusty**: Peeking over a visa form, thoughtful and slightly nervous
  - **Prompt**:

```
Warm illustrated storybook digital painting, soft painterly brush strokes. A student's desk with visa documents: a passport, application forms, a passport photo, a coffee cup, a desk lamp casting warm light, a touch of nervous anticipation. A small round friendly red panda character (ginger fur, cream face, big eyes) peeks over a visa form with a thoughtful, slightly nervous expression. Soft warm lamp light, intimate and slightly tense but hopeful. Terra-cotta, parchment, cream, charcoal palette. Medium shot, bottom 15% clean negative space. No text, no logos, no real identifiable landmarks, no photorealistic, no 3D, no anime. High detail, professional editorial illustration.
```

---

## ✅ Part 4 — OG Templates (9 images)

> These are branded graphic cards, NOT illustrated scenes. Same template, different title text. 1200×630px PNG.
> **Design**: parchment background + terra corner shape + Rusty face icon (left) + "redpandaguide" wordmark + page title in serif + thin teal rule under title.

- [ ] **OG-01 · Home**
  - **File**: `public/og/home.png`
  - **Title on card**: `Learn Chinese in China. No Fluff.`

- [ ] **OG-02 · Learn Chinese**
  - **File**: `public/og/learn-chinese.png`
  - **Title on card**: `Learn Chinese`

- [ ] **OG-03 · Study in China**
  - **File**: `public/og/study-in-china.png`
  - **Title on card**: `Study in China`

- [ ] **OG-04 · Cities**
  - **File**: `public/og/cities.png`
  - **Title on card**: `City Guides`

- [ ] **OG-05 · Visa Guide**
  - **File**: `public/og/visa-guide.png`
  - **Title on card**: `Visa Guide`

- [ ] **OG-06 · Blog**
  - **File**: `public/og/blog.png`
  - **Title on card**: `Notes from Guangzhou`

- [ ] **OG-07 · FAQ**
  - **File**: `public/og/faq.png`
  - **Title on card**: `FAQ`

- [ ] **OG-08 · Get Matched**
  - **File**: `public/og/get-matched.png`
  - **Title on card**: `Get Matched`

- [ ] **OG-09 · Thank You**
  - **File**: `public/og/get-matched-thank-you.png`
  - **Title on card**: `Thanks — We'll Be in Touch`

**OG template prompt (use for all 9, swap the title):**

```
Clean minimal branded social card graphic design, 1200×630 pixels. Warm parchment background (#f5f2ec) with a soft terra-cotta corner shape. Left side: a small round red panda face icon (ginger fur, cream face mask, big dark eyes, friendly). Center: the wordmark "redpandaguide" in small clean letters, and below it [PAGE TITLE] in elegant serif typography. A thin teal horizontal rule under the title. Professional, editorial, trustworthy, minimal. No photo, no illustration scene, no real landmarks, no stock photos. Flat graphic design only.
```

> **Sub-page OGs?** The metadata currently references 38 additional per-page OG paths. For MVP, generate the 9 above and tell me "Option A" — I'll remap all sub-pages to use their pillar's OG in one code pass. For full per-page coverage (Option B), the 38 remaining paths are listed at the bottom of this file.

---

## ✅ Part 5 — Post-Generation Quality Checks

> Run through these AFTER all images are generated and saved.

- [ ] **Style consistency** — Open all 13 illustrated images side by side. Do they look like the same illustrator? Same palette, brushwork, character style? Regenerate any outlier.
- [ ] **Rusty appears in every illustrated image** — Check all 13. Is he doing something different in each? Is he the same character?
- [ ] **No real landmarks** — Confirm no image shows Forbidden City, Oriental Pearl Tower, CCTV Tower, Canton Tower, Ping An Tower, or any identifiable real landmark. Regenerate if any.
- [ ] **No AI text** — Confirm no image has garbled text or fake characters in it. Regenerate if any.
- [ ] **Bottom 15% clean** — Each illustrated image has clean negative space at the bottom for the trust caption overlay.
- [ ] **File sizes** — Heroes under 300KB, OG under 200KB. Compress if needed.
- [ ] **File format** — Heroes/features = JPG, OG = PNG.
- [ ] **Filenames match exactly** — Every file is saved to the exact path listed above.

---

## ✅ Part 6 — After Images Are Placed (I do this)

> Tell me when all files are in place. I'll do the following:

- [ ] Wire `next/image` into each page that uses a hero/feature image (replacing current gradient/placeholder)
- [ ] Add `TrustCaption` overlay on each hero/feature image
- [ ] If OG Option A: remap sub-page OG metadata to pillar files
- [ ] Run `npx tsc --noEmit` — 0 errors
- [ ] Run `npx eslint .` — 0 errors
- [ ] Run `npm run build` — succeeds, all routes
- [ ] Visual smoke test: homepage, one city, one blog, one visa page

---

## 📎 Appendix — Sub-page OG paths (Option B only, 38 files)

> Only needed if you want a unique OG for every single page. Otherwise use Option A (9 pillar OGs) and I remap.

```
public/og/learn-chinese/online-vs-in-person.png
public/og/learn-chinese/hours-per-week.png
public/og/learn-chinese/how-long-to-get-conversational.png
public/og/learn-chinese/hsk-guide.png
public/og/learn-chinese/hsk-guide/what-is-hsk.png
public/og/learn-chinese/hsk-guide/hsk-levels-explained.png
public/og/learn-chinese/hsk-guide/how-to-prepare.png
public/og/learn-chinese/hsk-guide/hsk-and-visas.png
public/og/learn-chinese/hsk-guide/career-opportunities.png
public/og/study-in-china/budget-guide.png
public/og/study-in-china/tuition-costs.png
public/og/study-in-china/how-to-find-a-school.png
public/og/study-in-china/immersion-advantage.png
public/og/study-in-china/online-vs-in-china.png
public/og/cities/beijing.png
public/og/cities/shanghai.png
public/og/cities/guangzhou.png
public/og/cities/shenzhen.png
public/og/cities/chengdu.png
public/og/cities/foshan.png
public/og/cities/kunming.png
public/og/cities/zhuhai.png
public/og/blog/cost-of-living-foshan.png
public/og/blog/guangzhou-vs-chengdu.png
public/og/blog/hsk-4-eight-months.png
public/og/blog/what-i-wish-i-knew-x2-visa.png
public/og/visa-guide/cover-letter.png
public/og/visa-guide/rejection.png
public/og/visa-guide/x1-visa.png
public/og/visa-guide/x1-visa/application-process.png
public/og/visa-guide/x1-visa/documents.png
public/og/visa-guide/x1-visa/requirements.png
public/og/visa-guide/x1-visa/timeline.png
public/og/visa-guide/x1-vs-x2.png
public/og/visa-guide/x2-visa.png
public/og/visa-guide/x2-visa/application-process.png
public/og/visa-guide/x2-visa/documents.png
public/og/visa-guide/x2-visa/fees.png
public/og/visa-guide/x2-visa/requirements.png
public/og/visa-guide/x2-visa/timeline.png
```

---

## 📊 Progress Summary

| Section | Total | Completed | Remaining |
|---------|-------|-----------|-----------|
| Part 1: Homepage Hero | 1 | 0 | 1 |
| Part 2: City Heroes | 8 | 0 | 8 |
| Part 3: Blog Features | 4 | 0 | 4 |
| Part 4: OG Templates | 9 | 0 | 9 |
| Part 5: Quality Checks | 8 | 0 | 8 |
| Part 6: Code Wiring (me) | 7 | 0 | 7 |
| **Total** | **37** | **0** | **37** |