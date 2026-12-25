import type { Metadata } from "next";
import { Entry, EntrySection, PageHeader } from "@/components/entry";
import { EDUCATION } from "@/data/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Weon Yuan's engineering experience: PitchBook Origin, and before that eight years at IBM on compilers, cloud provisioning and security for IBM Z.",
};

export default function ExperiencePage() {
  const roles = [
    {
      company: "PitchBook",
      role: "Senior Software Engineer, full stack, Seattle",
      period: "Mar 2026 – now",
      bullets: [
        "Work on Origin, a deal-sourcing product for early-stage venture investors and PitchBook's first product built in-house since 2019. It launched in November 2026 and covers about 25 million companies.",
        "Responsible for autocomplete suggestions in Origin's search.",
      ],
    },
    {
      company: "Independent",
      role: "Creator of Breakdown, a personal finance app",
      period: "Started Nov 2024",
      bullets: [
        "Used AI to design and build a responsive PWA in a few weeks (TypeScript, React, Next.js, Firebase) with real‑time sync and secure authentication.",
        "Built dashboards for expense logging and monthly trend insights across mobile and desktop.",
      ],
    },
    {
      company: "IBM",
      role: "Advisory Software Engineer",
      period: "Jun 2016 – Oct\u00a02024",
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
    <>
      <PageHeader title="Experience">
        PitchBook Origin today. Before that, eight years at IBM, up to leading a team of 12.
      </PageHeader>
      <section className="wrap">
        <ul className="border-b">
          {roles.map((e) => (
            <Entry key={e.company} when={e.period} title={e.company} subtitle={e.role} as="h2">
              <ul className="list-disc space-y-3 pl-5 marker:text-muted-foreground max-lg:mt-3">
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Entry>
          ))}
        </ul>
      </section>
      <EntrySection title="Education">
        <Entry when={EDUCATION.period} title={EDUCATION.school} subtitle={EDUCATION.location}>
          <p>{EDUCATION.degree}</p>
          <p className="text-muted-foreground">{EDUCATION.minors}</p>
        </Entry>
      </EntrySection>
    </>
  );
}
