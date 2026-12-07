import type { MetadataRoute } from "next";
import { brand } from "@/brand.config";
import { industryPages } from "@/content/industry-pages";
import { servicePages } from "@/content/service-pages";
import { solutions } from "@/content/solutions";
import { posts } from "@/content/blog";
import { visibleProjects } from "@/content/projects";

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.9, changeFrequency: "monthly" },
  ...industryPages.map((p) => ({ path: `/industries/${p.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  ...servicePages.map((p) => ({ path: `/services/${p.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  { path: "/solutions", priority: 0.8, changeFrequency: "monthly" },
  ...solutions.map((p) => ({ path: `/solutions/${p.slug}`, priority: 0.7, changeFrequency: "monthly" as const })),
  { path: "/code-cleanup", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/case-studies", priority: 0.7, changeFrequency: "monthly" },
  ...visibleProjects.map((p) => ({ path: `/work/${p.slug}`, priority: 0.6, changeFrequency: "monthly" as const })),
  { path: "/why-growtk", priority: 0.6, changeFrequency: "monthly" },
  { path: "/security", priority: 0.6, changeFrequency: "monthly" },
  { path: "/technology", priority: 0.5, changeFrequency: "monthly" },
  { path: "/careers", priority: 0.4, changeFrequency: "monthly" },
  { path: "/process", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/team", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  { path: "/compliance", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${brand.domain}`;
  const now = new Date();
  const pages = routes.map((r) => ({
    url: `${base}${r.path === "/" ? "" : r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
  const articles = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(`${p.updated ?? p.published}T12:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...articles];
}
