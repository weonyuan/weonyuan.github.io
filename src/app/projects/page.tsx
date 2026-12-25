import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Weon Yuan: the Breakdown personal finance app, the IBM Z Deep Learning Compiler, and IBM Cloud Provisioning for z/OS.",
};

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">Projects</h1>
      <p className="mt-1 text-sm text-muted-foreground">Selected projects and case studies.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}