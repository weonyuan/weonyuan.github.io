import Link from "next/link";
import type { Project } from "@/data/site";

/** Opens the project's case study when it has one, otherwise its first external link. */
export function ProjectCard({ project: p }: { project: Project }) {
  const card = (
    <div className="h-full overflow-hidden rounded-2xl border p-5 transition duration-300 ease-in-out hover:shadow-xl hover:scale-105 hover:border-primary hover:bg-muted/30">
      <div className="mb-2 flex flex-wrap gap-1">
        {p.tags.slice(0, 2).map((t) => (
          <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-[10px]">
            {t}
          </span>
        ))}
      </div>
      <h3 className="text-lg font-semibold group-hover:underline">{p.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{p.summary}</p>
      <div className="mt-3 flex flex-wrap gap-1">
        {p.tags.slice(2).map((t) => (
          <span key={t} className="rounded-full border px-2 py-0.5 text-[10px]">
            {t}
          </span>
        ))}
      </div>
      {p.caseStudy && <p className="mt-4 text-sm font-medium">Read the case study</p>}
    </div>
  );

  if (p.caseStudy) {
    return (
      <Link href={`/projects/${p.caseStudy}`} className="group block h-full">
        {card}
      </Link>
    );
  }
  return (
    <a href={p.links?.[0]?.href} target="_blank" rel="noreferrer" className="group block h-full">
      {card}
    </a>
  );
}
