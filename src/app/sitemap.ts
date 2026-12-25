import type { MetadataRoute } from "next";
import { NAV, SITE } from "@/data/site";
import { getPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", ...NAV.map((n) => n.href)].map((path) => ({
    url: new URL(path, SITE.url).href,
  }));
  const posts = getPosts().map((post) => ({
    url: new URL(`/blog/${post.slug}`, SITE.url).href,
    lastModified: post.date,
  }));
  const blog = posts.length > 0 ? [{ url: new URL("/blog", SITE.url).href }] : [];
  return [...pages, ...blog, ...posts];
}
