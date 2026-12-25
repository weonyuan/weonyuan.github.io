import { Entry } from "@/components/entry";
import { formatDate } from "@/lib/format-date";

export type PostSummary = { slug: string; title: string; date: string; summary: string };

export function PostList({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="border-b">
      {posts.map((p) => (
        <Entry key={p.slug} when={formatDate(p.date)} title={p.title} href={`/blog/${p.slug}`} as="h2">
          <p>{p.summary}</p>
        </Entry>
      ))}
    </ul>
  );
}
