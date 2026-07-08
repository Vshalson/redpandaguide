export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  featured?: { title: string; href: string; description: string };
}

export const mainNav: NavItem[] = [
  {
    label: "Learn Chinese",
    href: "/learn-chinese/",
    children: [
      { label: "Online vs In-Person", href: "/learn-chinese/online-vs-in-person/" },
      { label: "Hours Per Week", href: "/learn-chinese/hours-per-week/" },
      { label: "How Long to Conversational", href: "/learn-chinese/how-long-to-get-conversational/" },
      { label: "HSK Guide", href: "/learn-chinese/hsk-guide/" },
    ],
    featured: {
      title: "The Complete HSK Guide",
      href: "/learn-chinese/hsk-guide/",
      description: "Everything about HSK levels, visa requirements, and career opportunities.",
    },
  },
  {
    label: "Study in China",
    href: "/study-in-china/",
    children: [
      { label: "Online vs In China", href: "/study-in-china/online-vs-in-china/" },
      { label: "Immersion Advantage", href: "/study-in-china/immersion-advantage/" },
      { label: "Budget Guide", href: "/study-in-china/budget-guide/" },
      { label: "Tuition Costs", href: "/study-in-china/tuition-costs/" },
      { label: "How to Find a School", href: "/study-in-china/how-to-find-a-school/" },
    ],
    featured: {
      title: "The Immersion Advantage",
      href: "/study-in-china/immersion-advantage/",
      description: "Why living in China accelerates your learning beyond what any app can offer.",
    },
  },
  {
    label: "Cities",
    href: "/cities/",
    children: [
      { label: "Guangzhou", href: "/cities/guangzhou/" },
      { label: "Foshan", href: "/cities/foshan/" },
      { label: "Shenzhen", href: "/cities/shenzhen/" },
      { label: "Zhuhai", href: "/cities/zhuhai/" },
      { label: "Chengdu", href: "/cities/chengdu/" },
      { label: "Kunming", href: "/cities/kunming/" },
      { label: "Shanghai", href: "/cities/shanghai/" },
      { label: "Beijing", href: "/cities/beijing/" },
    ],
    featured: {
      title: "Guangzhou — Affordable, Authentic, Underrated",
      href: "/cities/guangzhou/",
      description: "Why this city might be the best place to study Chinese.",
    },
  },
  {
    label: "Visa Guide",
    href: "/visa-guide/",
    children: [
      { label: "X1 vs X2", href: "/visa-guide/x1-vs-x2/" },
      { label: "X2 Visa", href: "/visa-guide/x2-visa/" },
      { label: "X1 Visa", href: "/visa-guide/x1-visa/" },
      { label: "Rejection & Reapplication", href: "/visa-guide/rejection/" },
      { label: "Cover Letter", href: "/visa-guide/cover-letter/" },
    ],
    featured: {
      title: "The Complete Visa Guide",
      href: "/visa-guide/",
      description: "Step-by-step process for X1 and X2 student visas.",
    },
  },
  {
    label: "Blog",
    href: "/blog/",
  },
];

export const footerNav = {
  learn: [
    { label: "How to Learn Chinese", href: "/learn-chinese/" },
    { label: "HSK Guide", href: "/learn-chinese/hsk-guide/" },
    { label: "Online vs In-Person", href: "/learn-chinese/online-vs-in-person/" },
  ],
  study: [
    { label: "Study in China", href: "/study-in-china/" },
    { label: "Budget Guide", href: "/study-in-china/budget-guide/" },
    { label: "Tuition Costs", href: "/study-in-china/tuition-costs/" },
    { label: "Find a School", href: "/study-in-china/how-to-find-a-school/" },
  ],
  visa: [
    { label: "X1 vs X2", href: "/visa-guide/x1-vs-x2/" },
    { label: "X2 Visa Guide", href: "/visa-guide/x2-visa/" },
    { label: "X1 Visa Guide", href: "/visa-guide/x1-visa/" },
    { label: "Cover Letter", href: "/visa-guide/cover-letter/" },
  ],
  cities: [
    { label: "Guangzhou", href: "/cities/guangzhou/" },
    { label: "Chengdu", href: "/cities/chengdu/" },
    { label: "Shanghai", href: "/cities/shanghai/" },
    { label: "Beijing", href: "/cities/beijing/" },
  ],
};
