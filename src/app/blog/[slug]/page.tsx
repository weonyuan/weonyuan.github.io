import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/blog/article";
import { PostBody } from "@/components/blog/post-body";
import { SITE } from "@/data/site";
import { getPost, getPosts } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getPosts().map(({ slug }) => ({ slug }));
  // A static export refuses to build when this list is empty, so until there is
  // a post, give it one address that renders the not-found page.
  if (slugs.length === 0 && process.env.STATIC_EXPORT === "true") return [{ slug: "none" }];
  return slugs;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      publishedTime: post.date,
      url: "./",
      siteName: SITE.name,
      locale: "en_US",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${SITE.name}, ${SITE.role}` }],
    },
    ...(post.draft && { robots: { index: false } }),
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <Article title={post.title} date={post.date} summary={post.summary}>
      <PostBody post={post} />
    </Article>
  );
}
