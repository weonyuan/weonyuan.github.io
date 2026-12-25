import Link from "next/link";
import type { PostSummary } from "@/lib/blog";
import { formatDate } from "./format-date";

export function PostList({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="divide-y">
      {posts.map((post) => (
        <li key={post.slug} className="py-6">
          <time dateTime={post.date} className="text-sm text-muted-foreground">
            {formatDate(post.date)}
          </time>
          <h2 className="mt-1 text-lg font-semibold">
            <Link href={`/blog/${post.slug}`} className="hover:underline">
              {post.title}
            </Link>
          </h2>
          <p className="mt-1 text-muted-foreground">{post.summary}</p>
        </li>
      ))}
    </ul>
  );
}
