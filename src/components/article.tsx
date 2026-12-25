import Link from "next/link";
import type { ReactNode } from "react";

/**
 * A page for reading: blog posts and project case studies.
 * `facts` fills the narrow column (dates, role, links); the text sits in the wide one.
 */
export function Article({
  title,
  summary,
  back,
  facts,
  children,
}: {
  title: string;
  summary?: string;
  back: { href: string; label: string };
  facts: { label: string; value: ReactNode }[];
  children: ReactNode;
}) {
  return (
    <article className="wrap pt-10 sm:pt-14">
      <header className="max-w-[52rem]">
        <p className="mb-6">
          <Link href={back.href} className="link text-primary">
            {back.label}
          </Link>
        </p>
        <h1 className="title-1">{title}</h1>
        {summary && <p className="mt-5 max-w-[41rem] text-xl leading-normal text-muted-foreground">{summary}</p>}
      </header>
      <div className="mt-10 grid gap-x-8 gap-y-10 border-t pt-7 sm:mt-14 lg:grid-cols-[9rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)]">
        <dl className="flex flex-wrap gap-x-10 gap-y-4 lg:flex-col">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="meta">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="prose">{children}</div>
      </div>
    </article>
  );
}
