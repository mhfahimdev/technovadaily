import { directory } from "@/lib/tools";
import type { MetadataRoute } from "next";
import { articleTags, categories, getSitemapData, type Article } from "@/lib/articles";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ articles, reviews }, tools] = await Promise.all([getSitemapData(), directory()]);
  const pages = ["", "/ai-tools", "/about", "/contact", "/privacy", "/terms", "/affiliate-disclosure", "/editorial-policy"];
  const authors = new Set([...articles, ...reviews].map((a) => a.authorSlug).filter(Boolean));
  const tagSlugs = new Set(articles.flatMap((a) => articleTags(a as Article)).map((t) => t.slug));
  const entries: MetadataRoute.Sitemap = [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "weekly" as const, priority: path ? 0.6 : 1 })),
    ...[...new Map([...categories, ...articles.map((a) => a.category)].map((c) => [c.slug, c])).values()].map((c) => ({ url: `${siteUrl}/category/${c.slug}`, changeFrequency: "daily" as const, priority: 0.8 })),
    ...Array.from(authors, (slug) => ({ url: `${siteUrl}/author/${slug}`, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...Array.from(tagSlugs, (slug) => ({ url: `${siteUrl}/tag/${slug}`, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...tools.map((t) => ({ url: `${siteUrl}/ai-tools/${t.slug}`, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...articles.map((a) => ({ url: `${siteUrl}/article/${a.slug}`, lastModified: a.updatedAt ?? a.publishedAt, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...reviews.map((r) => ({ url: `${siteUrl}/review/${r.slug}`, lastModified: r.updatedAt ?? r.publishedAt, changeFrequency: "monthly" as const, priority: 0.9 })),
  ];
  return [...new Map(entries.map((entry) => [entry.url, entry])).values()];
}
