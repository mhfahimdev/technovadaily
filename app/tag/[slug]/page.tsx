import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleListing from "@/components/ArticleListing";
import { articleTags, getArticles, tags } from "@/lib/articles";
import { archiveSeo } from "@/lib/seo";
import { indexable } from "@/lib/site";

export function generateStaticParams() { return tags.map((tag) => ({ slug: tag.slug })); }

export async function generateMetadata({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string; sort?: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const articles = await getArticles(200);
  const tag = articles.flatMap(articleTags).find((item) => item.slug === slug) ?? tags.find((item) => item.slug === slug);
  if (!tag) return { title: "Not found", robots: { index: false } };
  const query = await searchParams;
  const total = articles.filter(article => articleTags(article).some(item => item.slug === slug)).length;
  const seo = archiveSeo(`/tag/${tag.slug}`, query.page, total, query.sort);
  return { title: tag.title, description: `Articles about ${tag.title} from TechNovaDaily.`, alternates: { canonical: seo.canonical }, robots: seo.noindex || !indexable ? { index: false, follow: indexable } : undefined, openGraph: { title: tag.title, url: seo.canonical } };
}

export default async function TagPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string; sort?: string }> }) {
  const { slug } = await params;
  const articles = await getArticles(200);
  const tag = articles.flatMap(articleTags).find((item) => item.slug === slug) ?? tags.find((item) => item.slug === slug);
  if (!tag) notFound();
  const query = await searchParams;
  const matches = articles.filter((article) => articleTags(article).some((item) => item.slug === slug));
  return <ArticleListing title={tag.title} description={`${matches.length} published ${matches.length === 1 ? "article" : "articles"}`} articles={matches} page={Number(query.page ?? 1)} sort={query.sort === "oldest" ? "oldest" : "newest"} base={`/tag/${slug}`} />;
}
