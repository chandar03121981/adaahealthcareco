import type { MetadataRoute } from "next";

import { categories, site } from "@/lib/site";

const base = "https://adaahealthcareco.com";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about-us/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/products/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/contact-us/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/privacy-policy/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${base}/products/${category.slug}/`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes];
}
