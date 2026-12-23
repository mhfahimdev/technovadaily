import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { getArticles } from "@/lib/articles";

const author = { name: "TechNovaDaily Editorial Team", slug: "technovadaily-editorial-team", bio: "The editorial team behind TechNovaDaily: clear, practical coverage of artificial intelligence, technology, gadgets and future tech, without hype or fake reviews." };

export function generateStaticParams() { return [{ slug: author.slug }]; }
export const metadata: Metadata = { title: author.name, description: author.bio, alternates: { canonical: `/author/${author.slug}` } };

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  if ((await params).slug !== author.slug) notFound();
  const articles = (await getArticles()).filter((article) => article.authorSlug === author.slug);
  return (
    <div className="py-10">
      <h1 className="text-4xl font-black">{author.name}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">{author.bio}</p>
      <h2 className="mt-12 text-3xl font-black">Articles by this author</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
      </div>
    </div>
  );
}
