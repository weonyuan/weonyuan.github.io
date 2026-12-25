import { EDUCATION } from "@/data/site";

export default function ExperiencePage() {
  const roles = [
    {
      company: "PitchBook",
      role: "Senior Software Engineer, full stack. Seattle",
      period: "Mar 2026 — Present",
      bullets: [
        "Work on Origin, a deal-sourcing product for early-stage venture investors and PitchBook's first product built in-house since 2019. It launched in November 2026 and covers about 25 million companies.",
        "Responsible for autocomplete suggestions in Origin's search.",
      ],
    },
    {
      company: "Independent",
      role: "Creator — Breakdown (Personal Finance App)",
      period: "Started Nov 2024",
      bullets: [
        "Used AI to design and build a responsive PWA in a few weeks (TypeScript, React, Next.js, Firebase) with real‑time sync and secure authentication.",
        "Built dashboards for expense logging and monthly trend insights across mobile and desktop.",
      ],
    },
    {
      company: "IBM",
      role: "Advisory Software Engineer",
      period: "Jun 2016 — Oct 2024",
      bullets: [
        "Led a team of 12 engineers through sprint planning and execution, achieving 98% on‑time delivery over 3 years.",
        "Spearheaded a STRIDE‑based baseline threat model for ~1,100‑person Systems Z org; partnered with 20+ teams to standardize protocols and reduce modeling time from 8 weeks to ~1 week.",
        "Co‑designed an agile deployment roadmap with PMs/SMEs for two quarterly releases; used Jira to drive visibility and delivery.",
        "Led backend (C++/Java) for IBM Z Deep Learning Compiler, compiling ONNX models into optimized libraries; created runtime metrics tooling reducing troubleshooting time by 23%.",
        "Delivered Cloud Provisioning for z/OS across backend (Java), frontend (JavaScript), and security; adopted by six Fortune 500 companies.",
        "Automated legacy manual processes with Python scripts and Jenkins CI/CD, shrinking cycle time from ~1 week to 5 minutes.",
      ],
    },
  ];

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">Experience</h1>
      <div className="mt-6 space-y-6">
        {roles.map((e) => (
          <article key={e.company + e.role} className="rounded-2xl border p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-semibold">{e.company}</h2>
                <p className="text-sm text-muted-foreground">{e.role}</p>
              </div>
              <div className="text-xs text-muted-foreground">{e.period}</div>
            </div>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-muted-foreground">
              {e.bullets.map((b, i) => (<li key={i}>{b}</li>))}
            </ul>
          </article>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-semibold">Education</h2>
      <article className="mt-6 rounded-2xl border p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold">{EDUCATION.school}</h3>
            <p className="text-sm text-muted-foreground">{EDUCATION.degree}</p>
            <p className="text-sm text-muted-foreground">{EDUCATION.minors}</p>
          </div>
          <div className="text-xs text-muted-foreground">{EDUCATION.period}</div>
        </div>
      </article>
    </section>
  );
}