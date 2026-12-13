import type { MetadataRoute } from "next";
import { site } from "@/lib/seo";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return site
    ? ["/", ...projects.map((p) => "/projects/" + p.slug)].map((path) => ({
        url: site + path,
      }))
    : [];
}
