import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import Newsletter from "@/components/Newsletter";
import { formatDate, getArticle, getArticles } from "@/lib/articles";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const related = (await getArticles())
    .filter((item) => item.category.slug === article.category.slug && item.slug !== article.slug)
    .slice(0, 3);

  return (
    <div className="py-10">
      <article className="mx-auto max-w-3xl">
        <Link href={`/category/${article.category.slug}`} className="text-sm font-bold tracking-wide text-blue-600 uppercase">
          {article.category.title}
        </Link>
        <h1 className="mt-3 text-4xl leading-tight font-black md:text-5xl">{article.title}</h1>
        <p className="mt-4 text-xl leading-relaxed text-slate-600 dark:text-slate-300">{article.excerpt}</p>
        <p className="mt-6 border-y border-slate-200 py-4 text-sm text-slate-500 dark:border-slate-800">
          {article.authorName} · Published {formatDate(article.publishedAt)}
        </p>
        <div className="mt-8 space-y-5 text-lg leading-8 text-slate-800 dark:text-slate-200">
          {article.body?.map((block) => {
            const text = block.children?.map((child) => child.text).join("") ?? "";
            if (!text) return null;
            if (block.style === "h2") {
              return (
                <h2 key={block._key} className="pt-4 text-3xl font-black text-slate-900 dark:text-white">
                  {text}
                </h2>
              );
            }
            return <p key={block._key}>{text}</p>;
          })}
        </div>
      </article>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-3xl font-black">Related articles</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-14">
        <Newsletter />
      </div>
    </div>
  );
}
