import type { Metadata } from "next";
import { PageHeader } from "@/components/entry";
import { ProjectEntry } from "@/components/project-entry";
import { PROJECTS } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Weon Yuan: the Breakdown personal finance app, the IBM Z Deep Learning Compiler, and IBM Cloud Provisioning for z/OS.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects">
        A finance app of my own, and two products I helped lead at IBM.
      </PageHeader>
      <section className="wrap">
        <ul className="border-b">
          {PROJECTS.map((p) => (
            <ProjectEntry key={p.title} project={p} as="h2" />
          ))}
        </ul>
      </section>
    </>
  );
}
