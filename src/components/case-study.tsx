import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CaseStudy } from "@/data/case-studies";

function Gaps({ items }: { items?: string[] }) {
  if (process.env.NODE_ENV === "production" || !items?.length) return null;
  return (
    <div className="mt-4 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
      <p className="font-medium text-foreground">Still needed (hidden on the published site)</p>
      <ul className="mt-1 list-disc space-y-1 pl-5">
        {items.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>
    </div>
  );
}

export function CaseStudyLayout({ study }: { study: CaseStudy }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> All projects
      </Link>
      <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{study.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{study.summary}</p>

      <dl className="mt-8 grid gap-4 border-y py-5 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-muted-foreground">Role</dt>
          <dd className="mt-1">{study.role}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">When</dt>
          <dd className="mt-1">{study.period}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Built with</dt>
          <dd className="mt-1">{study.stack.join(", ")}</dd>
        </div>
      </dl>

      {study.links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {study.links.map((l) => (
            <Button key={l.href} asChild variant="outline">
              <a href={l.href} target="_blank" rel="noreferrer">
                {l.label} <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            </Button>
          ))}
        </div>
      )}

      {study.visuals.map((v) => (
        <figure key={v.src} className="mt-10">
          <Image src={v.src} alt={v.alt} width={v.width} height={v.height} className="h-auto w-full rounded-lg border" />
          <figcaption className="mt-2 text-sm text-muted-foreground">{v.caption}</figcaption>
        </figure>
      ))}
      <Gaps items={study.visualGaps} />

      {study.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="text-2xl font-semibold">{s.heading}</h2>
          {s.body?.map((p) => (
            <p key={p} className="mt-3 leading-7">
              {p}
            </p>
          ))}
          {s.points && (
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          <Gaps items={s.gaps} />
        </section>
      ))}
    </article>
  );
}
