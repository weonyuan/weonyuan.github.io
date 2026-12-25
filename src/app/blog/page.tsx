import type { Metadata } from "next";
import { PostList } from "@/components/blog/post-list";
import { getPosts } from "@/lib/blog";

export function generateMetadata(): Metadata {
  return {
    title: "Blog",
    description: "Notes on software engineering and side projects by Weon Yuan.",
    // Nothing links here until there is a post, so keep the empty page out of search.
    ...(getPosts().length === 0 && { robots: { index: false } }),
  };
}

export default function BlogPage() {
  const posts = getPosts().map(({ slug, title, date, summary }) => ({ slug, title, date, summary }));
  return (
    <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold">Blog</h1>
      {posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <p className="mt-4 text-muted-foreground">Nothing published yet.</p>
      )}
    </section>
  );
}
