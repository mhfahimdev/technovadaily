import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleListing from "@/components/ArticleListing";
import { articleTags, getArticles, publishedTags } from "@/lib/articles";

export async function generateStaticParams() { return publishedTags(await getArticles()).map((tag) => ({ slug: tag.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tag = publishedTags(await getArticles()).find((item) => item.slug === slug);
  if (!tag) return {};
  return { title: tag.title, description: `Articles about ${tag.title} from TechNovaDaily.`, alternates: { canonical: `/tag/${tag.slug}` } };
}

export default async function TagPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string; sort?: string }> }) {
  const { slug } = await params;
  const tag = publishedTags(await getArticles()).find((item) => item.slug === slug);
  if (!tag) notFound();
  const query = await searchParams;
  const articles = (await getArticles()).filter((article) => articleTags(article).some((item) => item.slug === slug));
  return <ArticleListing title={tag.title} description={`${articles.length} published ${articles.length === 1 ? "article" : "articles"}`} articles={articles} page={Number(query.page ?? 1)} sort={query.sort ?? "newest"} base={`/tag/${slug}`} />;
}
