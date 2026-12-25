import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleListing from "@/components/ArticleListing";
import { articleTags, getArticles, tags } from "@/lib/articles";

export function generateStaticParams() { return tags.map((tag) => ({ slug: tag.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const articles = await getArticles(200);
  const tag = articles.flatMap(articleTags).find((item) => item.slug === slug) ?? tags.find((item) => item.slug === slug);
  if (!tag) return { title: "Not found", robots: { index: false } };
  return { title: tag.title, description: `Articles about ${tag.title} from TechNovaDaily.`, alternates: { canonical: `/tag/${tag.slug}` } };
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
