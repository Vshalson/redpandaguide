import { readdirSync, readFileSync, writeFileSync, statSync } from "fs";
import { join } from "path";

function findPages(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const s = statSync(full);
    if (s.isDirectory()) {
      findPages(full, out);
    } else if (entry === "page.tsx" && !full.includes("page-client")) {
      out.push(full);
    }
  }
  return out;
}

const pages = findPages("src/app");

const overrides = {
  "src/app/(site)/page.tsx": {
    title: "Learn Chinese in China — A Practical Guide",
    description:
      "Honest, practical guidance for learning Mandarin in China. Compare cities, visas, schools, and budgets from someone who has done it.",
  },
  "src/app/(site)/learn-chinese/page.tsx": {
    title: "Learn Chinese — Methods, Costs & Timeline",
    description:
      "How to learn Mandarin: immersion vs online, group vs private, HSK guide, and realistic timelines to conversation.",
  },
  "src/app/(site)/study-in-china/page.tsx": {
    title: "Study in China — Schools, Costs & Life",
    description:
      "Everything you need to know about studying Mandarin in China: finding schools, tuition, budgets, and what a typical week looks like.",
  },
  "src/app/(site)/visa-guide/page.tsx": {
    title: "Visa Guide — X1, X2 & Extensions",
    description:
      "Step-by-step visa guide for China student visas. X1 vs X2, requirements, documents, timelines, fees, and what to do if rejected.",
  },
  "src/app/(site)/blog/what-i-wish-i-knew-x2-visa/page.tsx": {
    title: "What I Wish I Knew Before Applying for My X2 Visa",
    description:
      "The small details that nearly cost me my semester — and how to avoid them when applying for a China student visa.",
  },
  "src/app/(site)/blog/guangzhou-vs-chengdu/page.tsx": {
    title: "Guangzhou vs Chengdu: A Student's Honest Comparison",
    description:
      "Two years in two cities. Here's what actually matters when you're choosing where to study Mandarin in China.",
  },
  "src/app/(site)/blog/hsk-4-eight-months/page.tsx": {
    title: "How I Passed HSK 4 in 8 Months",
    description:
      "The study schedule, resources, and habits that worked — and the ones that didn't — for passing HSK 4 in under a year.",
  },
  "src/app/(site)/blog/cost-of-living-foshan/page.tsx": {
    title: "The True Cost of Living in Foshan as a Student",
    description:
      "Every yuan I spent in my first six months in Foshan, broken down by category. Real numbers, no fluff.",
  },
  "src/app/(site)/cities/beijing/page.tsx": {
    title: "Beijing City Guide",
    description:
      "Historic, political, harsh winters. Honest guide to cost, lifestyle, and language schools for students in Beijing.",
  },
  "src/app/(site)/cities/shanghai/page.tsx": {
    title: "Shanghai City Guide",
    description:
      "International, expensive, fast. Honest guide to cost, lifestyle, and language schools for students in Shanghai.",
  },
  "src/app/(site)/cities/guangzhou/page.tsx": {
    title: "Guangzhou City Guide",
    description:
      "Affordable, authentic, underrated. Honest guide to cost, lifestyle, and language schools for students in Guangzhou.",
  },
  "src/app/(site)/cities/shenzhen/page.tsx": {
    title: "Shenzhen City Guide",
    description:
      "Modern, tech hub, expensive. Honest guide to cost, lifestyle, and language schools for students in Shenzhen.",
  },
  "src/app/(site)/cities/chengdu/page.tsx": {
    title: "Chengdu City Guide",
    description:
      "Laid-back, great food, growing. Honest guide to cost, lifestyle, and language schools for students in Chengdu.",
  },
  "src/app/(site)/cities/foshan/page.tsx": {
    title: "Foshan City Guide",
    description:
      "Quiet, local, budget-friendly. Honest guide to cost, lifestyle, and language schools for students in Foshan.",
  },
  "src/app/(site)/cities/zhuhai/page.tsx": {
    title: "Zhuhai City Guide",
    description:
      "Coastal, relaxed, near Macau. Honest guide to cost, lifestyle, and language schools for students in Zhuhai.",
  },
  "src/app/(site)/cities/kunming/page.tsx": {
    title: "Kunming City Guide",
    description:
      "Spring weather, diverse, quiet. Honest guide to cost, lifestyle, and language schools for students in Kunming.",
  },
  "src/app/(site)/learn-chinese/online-vs-in-person/page.tsx": {
    title: "Online vs In-Person Chinese Classes",
    description:
      "Which is better for learning Mandarin? Compare flexibility, cost, speaking practice, and results for online vs in-person study.",
  },
  "src/app/(site)/learn-chinese/group-vs-one-on-one/page.tsx": {
    title: "Group vs One-on-One Chinese Classes",
    description:
      "Group classes are cheaper and social. Private tutoring is faster and flexible. Which fits your learning style and budget?",
  },
  "src/app/(site)/learn-chinese/hours-per-week/page.tsx": {
    title: "How Many Hours Per Week to Study Chinese",
    description:
      "Realistic study schedules from 5 to 40 hours per week. How much time you need to reach conversational fluency in Mandarin.",
  },
  "src/app/(site)/learn-chinese/how-long-to-get-conversational/page.tsx": {
    title: "How Long to Get Conversational in Chinese",
    description:
      "Timelines to conversational Mandarin based on intensity, prior language experience, and immersion level. Realistic expectations.",
  },
  "src/app/(site)/learn-chinese/cost-of-learning-chinese/page.tsx": {
    title: "Cost of Learning Chinese",
    description:
      "Breakdown of tuition, apps, tutoring, books, and exams. How much it really costs to learn Mandarin in 2026.",
  },
  "src/app/(site)/learn-chinese/hsk-guide/page.tsx": {
    title: "HSK Guide — Levels, Visas & Careers",
    description:
      "Complete guide to the HSK exam: what it is, level breakdown, how to prepare, and how it affects visas and job prospects.",
  },
  "src/app/(site)/learn-chinese/hsk-guide/what-is-hsk/page.tsx": {
    title: "What Is the HSK?",
    description:
      "Overview of China's official Mandarin proficiency test: structure, scoring, and whether you need it for study or work.",
  },
  "src/app/(site)/learn-chinese/hsk-guide/hsk-levels-explained/page.tsx": {
    title: "HSK Levels Explained",
    description:
      "What each HSK level means in practice: vocabulary counts, grammar concepts, and what you can actually do at each stage.",
  },
  "src/app/(site)/learn-chinese/hsk-guide/how-to-prepare/page.tsx": {
    title: "How to Prepare for the HSK",
    description:
      "Study plans, resources, and exam-day tips for passing the HSK. Strategies that work for self-study and classroom learners.",
  },
  "src/app/(site)/learn-chinese/hsk-guide/hsk-and-visas/page.tsx": {
    title: "HSK and Chinese Visas",
    description:
      "Do you need HSK for a student visa? How HSK scores affect university admissions, scholarships, and work permits in China.",
  },
  "src/app/(site)/learn-chinese/hsk-guide/career-opportunities/page.tsx": {
    title: "HSK Career Opportunities",
    description:
      "How HSK certification opens doors in business, translation, teaching, and multinational roles requiring Mandarin skills.",
  },
  "src/app/(site)/study-in-china/budget-guide/page.tsx": {
    title: "Student Budget Guide for China",
    description:
      "How to budget for life as a student in China: rent, food, transport, tuition, and emergency funds. Real numbers.",
  },
  "src/app/(site)/study-in-china/tuition-costs/page.tsx": {
    title: "Tuition Costs in China",
    description:
      "Compare tuition fees across universities and private language schools in China. What's included and what's extra.",
  },
  "src/app/(site)/study-in-china/how-to-find-a-school/page.tsx": {
    title: "How to Find a Language School in China",
    description:
      "Red flags, accreditation checks, and questions to ask before enrolling. How to pick a Mandarin school you can trust.",
  },
  "src/app/(site)/study-in-china/immersion-advantage/page.tsx": {
    title: "The Immersion Advantage",
    description:
      "Why learning Mandarin in China beats studying at home. The science of immersion and what to expect in your first month.",
  },
  "src/app/(site)/study-in-china/online-vs-in-china/page.tsx": {
    title: "Study Online vs In China",
    description:
      "Can you learn Mandarin without moving to China? Compare outcomes, costs, and speaking confidence for online vs in-country study.",
  },
  "src/app/(site)/visa-guide/x1-visa/page.tsx": {
    title: "X1 Visa — Long-Term Student Visa",
    description:
      "Complete guide to the X1 visa for long-term study in China: requirements, documents, timeline, and application process.",
  },
  "src/app/(site)/visa-guide/x1-visa/requirements/page.tsx": {
    title: "X1 Visa Requirements",
    description:
      "Eligibility, age limits, financial proof, and admission letter requirements for the China X1 long-term student visa.",
  },
  "src/app/(site)/visa-guide/x1-visa/documents/page.tsx": {
    title: "X1 Visa Documents Checklist",
    description:
      "Every document you need for an X1 visa application: passport, photos, JW form, admission letter, bank statements, and more.",
  },
  "src/app/(site)/visa-guide/x1-visa/application-process/page.tsx": {
    title: "X1 Visa Application Process",
    description:
      "Step-by-step process for applying for an X1 visa: where to apply, appointments, interviews, and processing times.",
  },
  "src/app/(site)/visa-guide/x1-visa/timeline/page.tsx": {
    title: "X1 Visa Timeline",
    description:
      "Realistic timeline from school application to X1 visa in hand. How long each step takes and when to start.",
  },
  "src/app/(site)/visa-guide/x2-visa/page.tsx": {
    title: "X2 Visa — Short-Term Student Visa",
    description:
      "Complete guide to the X2 visa for short-term study in China: requirements, documents, fees, and application process.",
  },
  "src/app/(site)/visa-guide/x2-visa/requirements/page.tsx": {
    title: "X2 Visa Requirements",
    description:
      "Eligibility and requirements for the China X2 short-term student visa. Who qualifies and what you need to apply.",
  },
  "src/app/(site)/visa-guide/x2-visa/documents/page.tsx": {
    title: "X2 Visa Documents Checklist",
    description:
      "Every document you need for an X2 visa application: passport, photos, admission letter, and supporting paperwork.",
  },
  "src/app/(site)/visa-guide/x2-visa/application-process/page.tsx": {
    title: "X2 Visa Application Process",
    description:
      "Step-by-step process for applying for an X2 visa: visa centers, appointments, and what to expect on the day.",
  },
  "src/app/(site)/visa-guide/x2-visa/timeline/page.tsx": {
    title: "X2 Visa Timeline",
    description:
      "How long does an X2 visa take? Realistic timeline from enrollment to visa approval for short-term study in China.",
  },
  "src/app/(site)/visa-guide/x2-visa/fees/page.tsx": {
    title: "X2 Visa Fees",
    description:
      "Current X2 visa fees by nationality, express processing costs, and extra charges to budget for your application.",
  },
  "src/app/(site)/visa-guide/x1-vs-x2/page.tsx": {
    title: "X1 vs X2 Visa — Which One Do You Need?",
    description:
      "Compare China's X1 and X2 student visas side by side: duration, requirements, documents, and how to choose.",
  },
  "src/app/(site)/visa-guide/visa-extension-in-china/page.tsx": {
    title: "Visa Extension in China",
    description:
      "How to extend a student visa inside China: where to go, documents needed, processing time, and common pitfalls.",
  },
  "src/app/(site)/visa-guide/physical-examination/page.tsx": {
    title: "Physical Examination for China Visa",
    description:
      "Required health checks for China student visas: what gets checked, where to go, costs, and tips to pass.",
  },
  "src/app/(site)/visa-guide/rejection/page.tsx": {
    title: "What If Your China Visa Is Rejected?",
    description:
      "Common reasons for China visa rejection, refund policies, and how to reapply successfully the next time.",
  },
  "src/app/(site)/visa-guide/cover-letter/page.tsx": {
    title: "Cover Letter Guide for China Visa",
    description:
      "A complete visa cover letter template with section-by-section annotations and common mistakes to avoid.",
  },
};

for (const path of pages) {
  const content = readFileSync(path, "utf-8");
  if (content.includes("export const metadata")) continue;

  const meta = overrides[path];
  if (!meta) {
    console.log("SKIP (no override):", path);
    continue;
  }

  const block = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "${meta.title}",
  description: "${meta.description}",
};

`;
  writeFileSync(path, block + content);
  console.log("OK:", path);
}
