import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import Newsletter from "@/components/Newsletter";
import { categories, getArticlesByCategory } from "@/lib/articles";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const articles = await getArticlesByCategory(slug);

  return (
    <div className="py-10">
      <h1 className="text-4xl font-black">{category.title}</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        {articles.length} published {articles.length === 1 ? "article" : "articles"}
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
      <div className="mt-14">
        <Newsletter />
      </div>
    </div>
  );
}
