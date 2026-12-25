import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleListing from "@/components/ArticleListing";
import { categories, getArticlesByCategory, getReviews } from "@/lib/articles";

export function generateStaticParams() { return categories.map((category) => ({ slug: category.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const articles = await getArticlesByCategory(slug);
  const category = articles[0]?.category ?? categories.find((item) => item.slug === slug);
  if (!category) return { title: "Not found", robots: { index: false } };
  return { title: category.title, description: `Latest ${category.title} articles from TechNovaDaily.`, alternates: { canonical: `/category/${category.slug}` }, openGraph: { title: category.title, url: `/category/${category.slug}` } };
}

export default async function CategoryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string; sort?: string }> }) {
  const { slug } = await params;
  const [categoryArticles, reviews] = await Promise.all([
    getArticlesByCategory(slug),
    slug === "reviews" ? getReviews() : Promise.resolve([]),
  ]);
  const articles = [...categoryArticles, ...reviews];
  const category = categoryArticles[0]?.category ?? categories.find((item) => item.slug === slug);
  if (!category) notFound();
  const query = await searchParams;
  return <ArticleListing title={category.title} description={`${articles.length} published ${articles.length === 1 ? "article" : "articles"}`} articles={articles} page={Number(query.page ?? 1)} sort={query.sort === "oldest" ? "oldest" : "newest"} base={`/category/${slug}`} currentCategory={category.slug} />;
}
