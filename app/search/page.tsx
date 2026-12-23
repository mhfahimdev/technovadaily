import ArticleCard from "@/components/ArticleCard";
import { getArticles, searchArticles } from "@/lib/articles";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const articles = q ? searchArticles(await getArticles(), q) : [];

  return (
    <div className="py-10">
      <h1 className="text-4xl font-black">Search articles</h1>
      <form className="mt-6 flex gap-3">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search articles…"
          className="w-full rounded-full border border-slate-300 px-5 py-3 text-base outline-none focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900"
        />
        <button className="rounded-full bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700">
          Search
        </button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        {["AI", "backup", "laptop"].map((term) => (
          <a
            key={term}
            href={`/search?q=${term}`}
            className="rounded-full bg-slate-100 px-4 py-2 font-semibold hover:text-blue-600 dark:bg-slate-800"
          >
            Try “{term}”
          </a>
        ))}
      </div>

      {q && (
        <p className="mt-8 text-slate-600 dark:text-slate-300">
          {articles.length} result{articles.length === 1 ? "" : "s"} for “{q}”
        </p>
      )}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
