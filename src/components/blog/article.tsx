import type { ReactNode } from "react";
import { Article as ReadingPage } from "@/components/article";
import { SITE } from "@/data/site";
import { formatDate } from "@/lib/format-date";

export function Article({
  title,
  date,
  summary,
  children,
}: {
  title: string;
  date: string;
  summary?: string;
  children: ReactNode;
}) {
  return (
    <ReadingPage
      title={title}
      summary={summary}
      back={{ href: "/blog", label: "All posts" }}
      facts={[
        { label: "Published", value: <time dateTime={date}>{formatDate(date)}</time> },
        { label: "Written by", value: SITE.name },
      ]}
    >
      {children}
    </ReadingPage>
  );
}
