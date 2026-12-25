export type CaseStudySection = {
  heading: string;
  body?: string[];
  points?: string[];
  /** Facts still needed from the owner. Shown by `npm run dev` only, never in the published site. */
  gaps?: string[];
};

export type CaseStudyVisual = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type CaseStudy = {
  /** URL segment: /projects/<slug>. Match it with `caseStudy` on the project in site.ts. */
  slug: string;
  title: string;
  summary: string;
  role: string;
  period: string;
  stack: string[];
  links: { label: string; href: string }[];
  visuals: CaseStudyVisual[];
  visualGaps?: string[];
  /** Keep the order: the problem, my role, what I built, the result. */
  sections: CaseStudySection[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "breakdown",
    title: "Breakdown",
    summary:
      "A private spending log for phone and desktop: enter each purchase yourself and see what is left in your monthly budget.",
    role: "Creator: design and development",
    period: "Nov 2024 to present",
    stack: ["TypeScript", "React", "Next.js", "Firebase"],
    links: [{ label: "Open Breakdown", href: "https://breakdown-eight.vercel.app/" }],
    visuals: [
      {
        src: "/projects/breakdown/sign-in.png",
        alt: "Breakdown's sign-in page: a one-line description of the app, a Trust this device checkbox and a Sign in with Google button.",
        caption: "The sign-in page. Keeping an offline copy on the device is a choice, and it is off by default.",
        width: 1408,
        height: 640,
      },
    ],
    visualGaps: ["Screenshots of expense logging and the monthly dashboard, using sample data."],
    sections: [
      {
        heading: "The problem",
        body: [
          "Breakdown answers one question: what is left in this month's budget? You enter purchases yourself, into a log that is private to you.",
        ],
        gaps: ["What were you using before, and what did it get wrong? Why manual entry instead of linking a bank?"],
      },
      {
        heading: "My role",
        body: [
          "I started Breakdown after leaving IBM, and designed and developed it, using AI to build the application, the persistence layer and the backend quickly.",
        ],
        gaps: ["Did you work alone, and which parts did you decide or check yourself rather than leave to AI?"],
      },
      {
        heading: "What I built",
        points: [
          "Expense logging and budgeting, with dashboards that track spending month by month.",
          "Google sign-in, with data saved in real time through Firebase.",
          "An optional offline copy of the log for trusted devices. The sign-in page advises against it on shared ones.",
          "One responsive progressive web app that works across mobile and desktop.",
        ],
        gaps: ["One decision that was hard, the options you weighed, and why you chose Firebase."],
      },
      {
        heading: "The result",
        body: ["The application, its persistence layer and its backend came together in a few weeks. Breakdown is live on the web."],
        gaps: ["Real numbers you are happy to publish, such as users or expenses logged, or what changed for you by using it."],
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
