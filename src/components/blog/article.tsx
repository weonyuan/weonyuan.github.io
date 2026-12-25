import type { PostSummary } from "@/lib/blog";
import { formatDate } from "./format-date";

type Props = Omit<PostSummary, "slug"> & { children: React.ReactNode };

export function Article({ title, date, summary, children }: Props) {
  return (
    <article className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <header>
        <time dateTime={date} className="text-sm text-muted-foreground">
          {formatDate(date)}
        </time>
        <h1 className="mt-2 text-3xl font-semibold">{title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{summary}</p>
      </header>
      <div className="prose mt-10">{children}</div>
    </article>
  );
}
