import type { MetadataRoute } from "next";
import { categories, getArticles, publishedTags } from "@/lib/articles";
import { siteUrl } from "@/lib/site";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();
  const tags = publishedTags(articles);
  const authors = new Set(["technovadaily-editorial-team", ...articles.map(a=>a.authorSlug).filter(Boolean)]);
  const pages = ["", "/ai-tools", "/about", "/contact", "/privacy", "/terms", "/affiliate-disclosure", "/editorial-policy", ...Array.from(authors,slug=>"/author/"+slug)];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "weekly" as const, priority: path ? 0.6 : 1 })),
    ...categories.map((c) => ({ url: `${siteUrl}/category/${c.slug}`, changeFrequency: "daily" as const, priority: 0.8 })),
    ...tags.map((t) => ({ url: `${siteUrl}/tag/${t.slug}`, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...articles.map((a) => ({ url: `${siteUrl}/article/${a.slug}`, lastModified: a.updatedAt ?? a.publishedAt, changeFrequency: "monthly" as const, priority: 0.9 })),
  ];
}
