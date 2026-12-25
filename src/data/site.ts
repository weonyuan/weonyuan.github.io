export const SITE = {
  name: "Weon Yuan",
  role: "Senior Software Engineer",
  description:
    "Senior software engineer in Kirkland, WA, working on PitchBook Origin. Previously eight years at IBM on mainframe provisioning, a deep learning compiler and security. Two US patents.",
  intro:
    "I work on PitchBook Origin, a new product that helps early-stage investors find startups before they raise. Before that I spent eight years at IBM on mainframe software: provisioning for z/OS, a deep learning compiler, and security threat modeling.",
  // DRAFT: neutral wording, because Weon is employed. Weon to confirm.
  next:
    "Email me if you'd like to talk about search, developer tools or getting a first version of a product built.",
  location: "Kirkland, WA, USA",
  email: "weon.yuan@gmail.com",
  phone: "+1 (808) 258-6386",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  resumeUrl: "/resume.pdf",
  social: [
    { label: "GitHub", href: "https://github.com/weonyuan" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/weonyuan/" },
  ],
} as const;

export type Project = {
  title: string;
  summary: string;
  tags: string[];
  links?: { label: string; href: string }[];
  image?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Breakdown",
    summary:
      "Responsive personal finance web app with real-time persistence and secure auth (TypeScript, React, Next.js, Firebase).",
    tags: ["TypeScript", "React", "Next.js", "Firebase", "Auth", "PWA"],
    links: [{ label: "Live", href: "https://breakdown-eight.vercel.app/" }],
  },
  {
    title: "IBM Z Deep Learning Compiler",
    summary:
      "Backend development (C++/Java) compiling ONNX models into optimized IBM Z libraries; built tooling to centralize runtime metrics and cut troubleshooting time by 23%.",
    tags: ["C++", "Java", "ONNX", "Compiler", "IBM Z", "Performance"],
    links: [{ label: "Repo", href: "https://github.com/IBM/zDLC" }],
  },
  {
    title: "IBM Cloud Provisioning for z/OS",
    summary:
      "Led product delivery and full-stack dev (Java/JavaScript) for a scalable enterprise app adopted by six Fortune 500s; automated legacy ops with Python + Jenkins CI/CD (week → 5 minutes).",
    tags: ["Java", "JavaScript", "z/OS", "CI/CD", "Jenkins", "Python"],
    links: [
      {
        label: "Docs",
        href: "https://www.ibm.com/docs/en/zos/2.4.0?topic=management-what-is-cloud-provisioning-zos",
      },
    ],
  },
];

export type Result = { change: string; detail: string };

export const RESULTS: Result[] = [
  {
    change: "About 1 week to 5 minutes",
    detail:
      "Replaced manual steps in Cloud Provisioning for z/OS with Python scripts and Jenkins pipelines.",
  },
  {
    change: "8 weeks to 1 week",
    detail:
      "Led a baseline STRIDE threat model for the 1,100-person Systems Z organization, working with more than 20 teams to standardize how they assess security.",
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
    granted: "November 2021",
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
  period: "Aug 2012 — May 2016",
} as const;

export const ABOUT = {
  story: [
    "I studied computer science at Marist College in Poughkeepsie, New York, with minors in psychology and global studies, and joined IBM in the same city in June 2016.",
    "My first six years went into Cloud Provisioning for z/OS, from the Java backend and JavaScript frontend to its security. In 2022 I moved to the IBM Z Deep Learning Compiler, which turns open-source AI models into libraries optimized for the mainframe. I led its backend development in C++ and Java.",
    "I left IBM in October 2024 and built Breakdown, a personal finance app for logging and budgeting expenses. Using AI, I had the app, its storage and its backend built in a few weeks.",
    "In March 2026 I joined PitchBook in Seattle to work on Origin, the company's first product built in-house since 2019. It launched in November 2026 and covers about 25 million companies, including many that haven't raised money yet. I'm responsible for the suggestions that appear as you type a search.",
  ],
  audiences: [
    {
      title: "For engineering teams",
      body: "I've led a team of 12 engineers and built software in Java, C++, JavaScript, TypeScript and Python.",
      link: { label: "See experience", href: "/experience" },
    },
    {
      title: "For founders and investors",
      body: "Breakdown is my own product, and I took it from an idea to a working app in a few weeks.",
      link: { label: "Open Breakdown", href: "https://breakdown-eight.vercel.app/" },
    },
  ],
};

export const NAV = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/#about", label: "About" },
] as const;