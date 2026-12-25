import { Entry } from "@/components/entry";
import type { Project } from "@/data/site";

/** Opens the project's case study when it has one, otherwise its first external link. */
export function ProjectEntry({ project: p, as }: { project: Project; as?: "h2" | "h3" }) {
  return (
    <Entry
      when={p.period}
      title={p.title}
      href={p.caseStudy ? `/projects/${p.caseStudy}` : p.links?.[0]?.href}
      as={as}
    >
      <p>{p.summary}</p>
      <p className="meta">{p.tags.join(", ")}</p>
    </Entry>
  );
}
