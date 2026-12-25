import type { MetadataRoute } from "next";
import { NAV, SITE } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...NAV.map((n) => n.href)].map((path) => ({
    url: new URL(path, SITE.url).href,
  }));
}
