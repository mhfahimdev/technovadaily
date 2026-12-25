import ArticleCard from "@/components/ArticleCard";
import type { Metadata } from "next";
import Pagination from "@/components/Pagination";
import { articleTags, categories, getArticles, paginate, searchArticles, tags } from "@/lib/articles";

export const metadata: Metadata = { title: "Search", alternates: { canonical: "/search" }, robots: { index: false } };

const selectClass = "w-full min-w-0 rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; category?: string | string[]; tag?: string | string[]; sort?: string | string[]; page?: string | string[] }>;
}) {
  const params = await searchParams;
  const first = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value) ?? "";
  const q = first(params.q).trim().slice(0, 100);
  const category = categories.some((item) => item.slug === first(params.category)) ? first(params.category) : "";
  const tag = tags.some((item) => item.slug === first(params.tag)) ? first(params.tag) : "";
  const sort = ["newest", "oldest"].includes(first(params.sort)) ? first(params.sort) : "relevant";
  const all = await getArticles();
  const found = q ? searchArticles(all, q) : all;
  const filtered = found.filter((a) =>
    (!category || a.category.slug === category) && (!tag || articleTags(a).some((item) => item.slug === tag)));
  const sorted = sort === "relevant" ? filtered : [...filtered].sort((a, b) =>
    sort === "newest" ? b.publishedAt.localeCompare(a.publishedAt) : a.publishedAt.localeCompare(b.publishedAt));
  const result = paginate(sorted, Number(first(params.page)));
  const chipHref = (slug: string) => `/search?${new URLSearchParams({ ...(q && { q }), ...(slug !== tag && { tag: slug }) })}`;

  return (
    <div className="mx-auto max-w-4xl py-10">
      <p className="text-sm font-black tracking-widest text-blue-600 dark:text-blue-300">SEARCH</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
        {q ? <>Results for &ldquo;{q}&rdquo;</> : "Search articles"}
      </h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
        Search articles, sections, tags, and authors — then filter and sort.
      </p>

      <form className="mt-8">
        <div className="flex gap-3">
          <input
            type="search" name="q" aria-label="Search articles"
            defaultValue={q}
            placeholder="Search articles…"
            className="min-w-0 w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 text-base text-slate-900 outline-none focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <button aria-label="Search" className="shrink-0 rounded-2xl bg-blue-600 px-5 text-white hover:bg-blue-700">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {tags.map((item) => (
            <a
              key={item.slug}
              href={chipHref(item.slug)}
              aria-current={item.slug === tag ? "true" : undefined}
              className={`rounded-full border px-5 py-2.5 font-semibold ${item.slug === tag
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-300 text-slate-900 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:text-slate-100 dark:hover:border-blue-300 dark:hover:text-blue-300"}`}
            >
              {item.title}
            </a>
          ))}
        </div>

        <div className="mt-6 space-y-4 rounded-3xl border border-slate-300 p-5 dark:border-slate-700">
          <div className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
            <label htmlFor="section" className="font-bold">Section</label>
            <select id="section" name="category" defaultValue={category} className={selectClass}>
              <option value="">All sections</option>
              {categories.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
            <label htmlFor="tag" className="font-bold">Tag</label>
            <select id="tag" name="tag" defaultValue={tag} className={selectClass}>
              <option value="">All tags</option>
              {tags.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
            <label htmlFor="sort" className="font-bold">Sort</label>
            <select id="sort" name="sort" defaultValue={sort} className={selectClass}>
              <option value="relevant">Most relevant</option>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
          <div className="text-right">
            <button className="rounded-full bg-blue-600 px-6 py-2.5 font-bold text-white hover:bg-blue-700">Apply</button>
          </div>
        </div>
      </form>

      <p className="mt-8 text-slate-600 dark:text-slate-300">
        {filtered.length} article{filtered.length === 1 ? "" : "s"} found.
      </p>
      {result.items.length ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {result.items.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-slate-600 dark:text-slate-300">No articles found. Try another search, section, or tag.</p>
      )}
      <Pagination
        base={`/search?${new URLSearchParams({ q, category, tag, sort })}`}
        current={result.current} total={result.totalPages}
      />
    </div>
  );
}
