import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return [
    "",
    "/about",
    "/experience",
    "/projects",
    ...projects.map((project) => `/projects/${project.slug}`),
    "/contact",
    "/resume",
    "/privacy",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
