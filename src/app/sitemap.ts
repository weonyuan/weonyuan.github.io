import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/data/case-studies";
import { NAV, SITE } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = NAV.map((n) => n.href).filter((href) => !href.includes("#"));
  const caseStudies = CASE_STUDIES.map((c) => `/projects/${c.slug}`);
  // Every page but the home page is served with a trailing slash.
  return ["/", ...[...pages, ...caseStudies].map((p) => `${p}/`)].map((path) => ({
    url: new URL(path, SITE.url).href,
  }));
}
