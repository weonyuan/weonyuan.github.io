import type { Metadata } from "next";
import { PostList } from "@/components/blog/post-list";
import { PageHeader } from "@/components/entry";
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
    <>
      <PageHeader title="Blog">Notes on software engineering and side projects.</PageHeader>
      <section className="wrap">
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <p className="border-t pt-7">Nothing published yet.</p>
        )}
      </section>
    </>
  );
}
