import ArticleCard from "@/components/ArticleCard";
import Newsletter from "@/components/Newsletter";
import Pagination from "@/components/Pagination";
import type { Article } from "@/lib/articles";
import { paginate } from "@/lib/articles";

export default function ArticleListing({ title, description, articles, page, sort, base }: {
  title: string; description: string; articles: Article[]; page: number; sort: string; base: string;
}) {
  const sorted = [...articles].sort((a, b) => sort === "oldest" ? a.publishedAt.localeCompare(b.publishedAt) : b.publishedAt.localeCompare(a.publishedAt));
  const result = paginate(sorted, page);
  return (
    <div className="py-10">
      <h1 className="text-4xl font-black">{title}</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">{description}</p>
      <form className="mt-6 flex flex-wrap items-center gap-3">
        <label htmlFor="sort" className="text-sm font-semibold">Sort</label>
        <select id="sort" name="sort" defaultValue={sort} className="rounded-full border border-slate-300 px-4 py-2 dark:border-slate-700 dark:bg-slate-900">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
        <button className="rounded-full bg-blue-600 px-5 py-2 font-bold text-white">Apply</button>
      </form>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {result.items.map((article) => <ArticleCard key={article.slug} article={article} />)}
      </div>
      {articles.length === 0 && <p className="mt-8 text-slate-500">No articles here yet.</p>}
      <Pagination base={`${base}?sort=${sort}`} current={result.current} total={result.totalPages} />
      <div className="mt-14"><Newsletter /></div>
    </div>
  );
}
