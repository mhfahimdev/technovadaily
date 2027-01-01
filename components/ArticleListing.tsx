import ArticleCard from "@/components/ArticleCard";
import Newsletter from "@/components/Newsletter";
import Pagination from "@/components/Pagination";
import type { Article } from "@/lib/articles";
import Link from "next/link";
import { categories, paginate } from "@/lib/articles";

export default function ArticleListing({ title, description, articles, page, sort, base, currentCategory, totalPages }: {
  title: string; description: string; articles: Article[]; page: number; sort: string; base: string; currentCategory?: string; totalPages?: number;
}) {
  const sorted = totalPages ? articles : [...articles].sort((a, b) => sort === "oldest" ? a.publishedAt.localeCompare(b.publishedAt) : b.publishedAt.localeCompare(a.publishedAt));
  const result = totalPages ? { items: sorted, current: Math.min(Math.max(1, page || 1), totalPages), totalPages } : paginate(sorted, page);
  return (
    <div className="py-10">
      <h1 className="text-3xl font-black tracking-tight text-[#111827] md:text-4xl dark:text-white">{title}</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">{description}</p>
      <nav aria-label="Categories" className="mt-6 flex flex-wrap gap-2">{categories.map((category) => <Link key={category.slug} href={`/category/${category.slug}`} aria-current={category.slug === currentCategory ? "page" : undefined} className="rounded-full border border-slate-300 px-3.5 py-1.5 text-sm font-semibold text-slate-700 dark:text-slate-100 hover:border-[#2563eb] hover:text-[#2563eb] dark:hover:text-[#93c5fd] aria-[current=page]:border-[#2563eb] aria-[current=page]:bg-[#2563eb] aria-[current=page]:text-white dark:border-slate-700 dark:bg-slate-900 dark:aria-[current=page]:bg-[#2563eb] dark:aria-[current=page]:text-white">{category.title}</Link>)}</nav>
      <form className="mt-5 flex flex-wrap items-center gap-3">
        <label htmlFor="sort" className="text-sm font-semibold text-slate-700 dark:text-slate-200">Sort</label>
        <select id="sort" name="sort" defaultValue={sort} className="w-full rounded-full border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 sm:w-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
        <button className="rounded-full bg-blue-600 px-5 py-2 font-bold text-white">Apply</button>
      </form>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {result.items.map((article) => <ArticleCard key={article.slug} article={article} />)}
      </div>
      {articles.length === 0 && <p className="mt-8 text-slate-500 dark:text-slate-400">No articles here yet.</p>}
      <Pagination base={sort === "oldest" ? `${base}?sort=oldest` : base} current={result.current} total={result.totalPages} />
      <div className="mt-14"><Newsletter /></div>
    </div>
  );
}
