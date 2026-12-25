import ArticleCard from "@/components/ArticleCard";
import type { Metadata } from "next";
import Pagination from "@/components/Pagination";
import { categories, getArticles, paginate, searchArticles } from "@/lib/articles";

export const metadata: Metadata = { title: "Search", alternates: { canonical: "/search" }, robots: { index: false } };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; category?: string | string[]; page?: string | string[] }>;
}) {
  const params = await searchParams;
  const first = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value) ?? "";
  const q = first(params.q).trim().slice(0, 100);
  const category = first(params.category);
  const page = first(params.page);
  const found = q ? searchArticles(await getArticles(), q) : [];
  const filtered = category ? found.filter((a) => a.category.slug === category) : found;
  const result = paginate(filtered, Number(page));
  const articles = result.items;

  return (
    <div className="py-10">
      <h1 className="text-4xl font-black">Search articles</h1>
      <form className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          name="q" aria-label="Search articles"
          defaultValue={q}
          placeholder="Search articles…"
          className="min-w-0 w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-base text-slate-900 outline-none focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <select name="category" defaultValue={category} aria-label="Category" className="rounded-full border border-slate-300 bg-white px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
          <option value="">All categories</option>
          {categories.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
        </select>
        <button className="rounded-full bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700">
          Search
        </button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        {["AI", "backup", "laptop"].map((term) => (
          <a
            key={term}
            href={`/search?q=${term}`}
            className="rounded-full bg-slate-100 px-4 py-2 font-semibold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-300 dark:bg-slate-800"
          >
            Try “{term}”
          </a>
        ))}
      </div>

      {q && (
        <p className="mt-8 text-slate-600 dark:text-slate-300">
          {filtered.length} result{filtered.length === 1 ? "" : "s"} for “{q}”
        </p>
      )}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
      <Pagination base={`/search?q=${encodeURIComponent(q)}&category=${encodeURIComponent(category)}`} current={result.current} total={result.totalPages} />
    </div>
  );
}
