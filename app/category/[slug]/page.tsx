import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleListing from "@/components/ArticleListing";
import { categories, getCategoryPage } from "@/lib/articles";
import { archiveSeo } from "@/lib/seo";
import { indexable } from "@/lib/site";

export function generateStaticParams() { return categories.map((category) => ({ slug: category.slug })); }

export async function generateMetadata({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string; sort?: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const known = categories.find((item) => item.slug === slug);
  const category = known ?? (await getCategoryPage(slug, 1, "newest", 1)).items[0]?.category;
  if (!category) return { title: "Not found", robots: { index: false } };
  const total = (await getCategoryPage(slug, 1, "newest", 1)).total;
  const query = await searchParams;
  const seo = archiveSeo(`/category/${category.slug}`, query.page, total, query.sort);
  return { title: category.title, robots: seo.noindex || !indexable ? { index: false, follow: indexable } : undefined, description: `Latest ${category.title} articles from TechNovaDaily.`, alternates: { canonical: seo.canonical }, openGraph: { title: category.title, url: seo.canonical } };
}

export default async function CategoryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string; sort?: string }> }) {
  const { slug } = await params;
  const query = await searchParams;
  const sort = query.sort === "oldest" ? "oldest" : "newest";
  const page = Number(query.page ?? 1);
  const result = await getCategoryPage(slug, page, sort);
  const category = categories.find((item) => item.slug === slug) ?? result.items[0]?.category;
  if (!category) notFound();
  return <ArticleListing title={category.title} description={`${result.total} published ${result.total === 1 ? "article" : "articles"}`} articles={result.items} page={result.current} sort={sort} base={`/category/${slug}`} currentCategory={category.slug} totalPages={result.totalPages} />;
}
