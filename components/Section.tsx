import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/lib/articles";
export default function Section({
  title,
  href,
  articles,
}: {
  title: string;
  href?: string;
  articles: Article[];
}) {
  if (!articles.length) return null;
  return (
    <section className="mt-12 border-t-2 border-slate-900 pt-5 dark:border-slate-100">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl tracking-tight font-black">{title}</h2>
        {href && (
          <Link
            href={href}
            className="shrink-0 text-sm font-semibold text-blue-700 dark:text-blue-400"
          >
            View all →
          </Link>
        )}
      </div>
      <div
        className={
          "mt-6 grid gap-x-6 gap-y-9 " +
          (articles.length === 1
            ? "md:grid-cols-[minmax(0,1fr)]"
            : articles.length === 2
              ? "sm:grid-cols-2"
              : "sm:grid-cols-2 lg:grid-cols-3")
        }
      >
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}
