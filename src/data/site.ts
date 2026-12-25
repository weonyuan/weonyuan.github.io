export const SITE = {
  name: "Weon Yuan",
  role: "Senior Software Engineer",
  description:
    "Senior software engineer in Kirkland, WA. Eight years at IBM on mainframe provisioning, a deep learning compiler and security, two US patents, and now Breakdown, a personal finance app.",
  headline: "I make slow engineering work fast.",
  intro:
    "I spent eight years at IBM building mainframe software: provisioning for z/OS, a deep learning compiler, and a security threat model for its 1,100-person Systems Z group. Now I'm building Breakdown, a personal finance app.",
  // DRAFT: a guess at direction, not taken from the resume. Weon to confirm.
  next:
    "Next, I'm looking for a senior engineering role on systems, security or developer tools. I'm also glad to talk with anyone interested in backing or building on Breakdown.",
  location: "Kirkland, WA, USA",
  email: "weon.yuan@gmail.com",
  phone: "+1 (808) 258-6386",
  // The site's public address. Canonical links, link previews, sitemap.xml and
  // robots.txt all use it. Vercel supplies its own address, or the custom domain
  // once there is one. NEXT_PUBLIC_SITE_URL overrides both.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://weonyuan.github.io"),
  resumeUrl: "/resume.pdf",
  social: [
    { label: "GitHub", href: "https://github.com/weonyuan" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/weonyuan/" },
  ],
} as const;

export type Project = {
  title: string;
  period: string;
  summary: string;
  tags: string[];
  links?: { label: string; href: string }[];
  image?: string;
  /** Slug of the project's page in case-studies.ts, if it has one. */
  caseStudy?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Breakdown",
    period: "Nov 2024 – now",
    summary:
      "A private spending log for phone and desktop. You enter each purchase yourself and see what is left in your monthly budget.",
    tags: ["TypeScript", "React", "Next.js", "Firebase", "Auth", "PWA"],
    links: [{ label: "Live", href: "https://breakdown-eight.vercel.app/" }],
    caseStudy: "breakdown",
  },
  {
    title: "IBM Z Deep Learning Compiler",
    period: "2022 – 2024",
    summary:
      "Turns open-source AI models into libraries optimized for the mainframe. I led backend development and built tooling that cut troubleshooting time by 23%.",
    tags: ["C++", "Java", "ONNX", "Compiler", "IBM Z", "Performance"],
    links: [{ label: "Repo", href: "https://github.com/IBM/zDLC" }],
  },
  {
    title: "IBM Cloud Provisioning for z/OS",
    period: "2016 – 2022",
    summary:
      "An enterprise product adopted by six Fortune 500 companies. I led delivery and worked on the backend, frontend and security.",
    tags: ["Java", "JavaScript", "z/OS", "CI/CD", "Jenkins", "Python"],
    links: [
      {
        label: "Docs",
        href: "https://www.ibm.com/docs/en/zos/2.4.0?topic=management-what-is-cloud-provisioning-zos",
      },
    ],
  },
];

export type Result = {
  change: string;
  detail: string;
  /** Set for results that are a time saved, which are drawn as bars. `remaining` is after ÷ before. */
  bars?: { before: string; after: string; remaining: number };
};

export const RESULTS: Result[] = [
  {
    change: "About 1 week to 5 minutes",
    detail:
      "Replaced manual steps in Cloud Provisioning for z/OS with Python scripts and Jenkins pipelines.",
    bars: { before: "1 week", after: "5 minutes", remaining: 5 / (7 * 24 * 60) },
  },
  {
    change: "8 weeks to 1 week",
    detail:
      "Led a baseline STRIDE threat model for the 1,100-person Systems Z organization, working with more than 20 teams to standardize how they assess security.",
    bars: { before: "8 weeks", after: "1 week", remaining: 1 / 8 },
  },
  {
    change: "6 Fortune 500 companies",
    detail:
      "Adopted Cloud Provisioning for z/OS, where I led delivery and worked on the backend, frontend and security.",
  },
  {
    change: "98% on time",
    detail: "Key deliverables over three years, leading a team of 12 engineers.",
  },
];

export type Patent = {
  title: string;
  number: string;
  granted: string;
  summary: string;
  href: string;
};

// Titles, numbers and dates checked against the public patent records.
export const PATENTS: Patent[] = [
  {
    title: "Automated intelligent file conversion and execution",
    number: "US 11,645,239 B2",
    granted: "May 2023",
    summary:
      "Converts a workflow written for one tool into the format of another, checks the result against that format's schema, and sends it to a server to run.",
    href: "https://patents.google.com/patent/US11645239B2/en",
  },
  {
    title: "Dynamic routing system",
    number: "US 11,181,387 B2",
    granted: "Nov 2021",
    summary:
      "Plans a route through a mix of fixed and flexible stops, then reorders it as the traveler moves so they still arrive on time.",
    href: "https://patents.google.com/patent/US11181387B2/en",
  },
];

export const EDUCATION = {
  school: "Marist College",
  location: "Poughkeepsie, NY",
  degree: "BS in Computer Science",
  minors: "Minors in Psychology and Global Studies",
  period: "2012 – 2016",
} as const;

export const ABOUT = {
  story: [
    "I studied computer science at Marist College in Poughkeepsie, New York, with minors in psychology and global studies, and joined IBM in the same city in June 2016.",
    "My first six years went into Cloud Provisioning for z/OS, from the Java backend and JavaScript frontend to its security. In 2022 I moved to the IBM Z Deep Learning Compiler, which turns open-source AI models into libraries optimized for the mainframe. I led its backend development in C++ and Java.",
    "I left IBM in October 2024 and started Breakdown the next month. It lets people log expenses and follow their monthly spending from a phone or a computer.",
  ],
  // DRAFT: the asks below are a guess at direction. Weon to confirm.
  audiences: [
    {
      title: "If you're hiring",
      body: "I've led a team of 12 engineers and built software in Java, C++, JavaScript, TypeScript and Python. My resume has the full history.",
      link: { label: "View resume", href: "/resume.pdf" },
    },
    {
      title: "If you invest or build",
      body: "Breakdown is the product I'm working on now. I'd like to hear from people who know personal finance products or want to help this one grow.",
      link: { label: "Open Breakdown", href: "https://breakdown-eight.vercel.app/" },
    },
  ],
};

export const NAV = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/#about", label: "About" },
] as const;