import Image from "next/image";
import { Article } from "@/components/article";
import type { CaseStudy } from "@/data/case-studies";

function Gaps({ items }: { items?: string[] }) {
  if (process.env.NODE_ENV === "production" || !items?.length) return null;
  return (
    <div className="border border-dashed border-input p-4 text-base text-muted-foreground">
      <p className="font-semibold text-foreground">Still needed (hidden on the published site)</p>
      <ul className="mt-1">
        {items.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>
    </div>
  );
}

export function CaseStudyLayout({ study }: { study: CaseStudy }) {
  return (
    <Article
      title={study.title}
      summary={study.summary}
      back={{ href: "/projects", label: "All projects" }}
      facts={[
        { label: "Role", value: study.role },
        { label: "When", value: study.period },
        { label: "Built with", value: study.stack.join(", ") },
        ...study.links.map((l) => ({
          label: "See it",
          value: (
            <a href={l.href} className="link text-primary">
              {l.label}
            </a>
          ),
        })),
      ]}
    >
      {study.visuals.map((v) => (
        <figure key={v.src}>
          <Image src={v.src} alt={v.alt} width={v.width} height={v.height} />
          <figcaption>{v.caption}</figcaption>
        </figure>
      ))}
      <Gaps items={study.visualGaps} />
      {study.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.body?.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {s.points && (
            <ul>
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          <Gaps items={s.gaps} />
        </section>
      ))}
    </Article>
  );
}
