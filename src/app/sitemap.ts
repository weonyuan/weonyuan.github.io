import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/data/case-studies";
import { NAV, SITE } from "@/data/site";
import { getPosts } from "@/lib/blog";

export const dynamic = "force-static";

// The static export serves every page but the home page with a trailing slash.
const slash = process.env.STATIC_EXPORT === "true" ? "/" : "";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const pages = [
    ...NAV.map((n) => n.href).filter((href) => !href.includes("#")),
    ...CASE_STUDIES.map((c) => `/projects/${c.slug}`),
    ...(posts.length > 0 ? ["/blog"] : []),
  ];

  return [
    { url: new URL("/", SITE.url).href },
    ...pages.map((path) => ({ url: new URL(path + slash, SITE.url).href })),
    ...posts.map((post) => ({
      url: new URL(`/blog/${post.slug}${slash}`, SITE.url).href,
      lastModified: post.date,
    })),
  ];
}
