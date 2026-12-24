import { directory } from "@/lib/tools";
import type { MetadataRoute } from "next";
import { articleTags, categories, getArticles, tags } from "@/lib/articles";
import { siteUrl } from "@/lib/site";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();
  const pages = ["", "/ai-tools", "/about", "/contact", "/privacy", "/terms", "/affiliate-disclosure", "/editorial-policy", "/author/technovadaily-editorial-team"];
  const authors = new Set(articles.map(a => a.authorSlug));
  authors.delete("technovadaily-editorial-team");
  const categorySlugs = new Set([...categories, ...articles.map(a => a.category)].map(c => c.slug));
  const tagSlugs = new Set([...tags, ...articles.flatMap(articleTags)].map(t => t.slug));
  return [
    ...(await directory()).map(t=>({url:siteUrl+"/ai-tools/"+t.slug})),
    ...Array.from(authors, slug => ({ url: `${siteUrl}/author/${slug}` })),
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "weekly" as const, priority: path ? 0.6 : 1 })),
    ...Array.from(categorySlugs, (slug) => ({ url: `${siteUrl}/category/${slug}`, changeFrequency: "daily" as const, priority: 0.8 })),
    ...Array.from(tagSlugs, (slug) => ({ url: `${siteUrl}/tag/${slug}`, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...articles.map((a) => ({ url: `${siteUrl}/article/${a.slug}`, lastModified: a.updatedAt ?? a.publishedAt, changeFrequency: "monthly" as const, priority: 0.9 })),
  ];
}
