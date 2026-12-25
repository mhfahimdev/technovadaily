import type { Metadata } from "next";
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import Newsletter from "@/components/Newsletter";
import Section from "@/components/Section";
import { categories, formatDate, getArticles } from "@/lib/articles";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const articles = await getArticles();
  const lead = articles.find((article) => article.featured) ?? articles[0];
  const rest = articles.filter((article) => article !== lead);
  const pickCount = Math.max(0, Math.min(4, rest.length - 1));
  const picks = rest.filter((a) => a.featured).slice(0, pickCount);
  for (const article of rest) {
    if (picks.length >= pickCount) break;
    if (!picks.some((p) => p.category.slug === article.category.slug))
      picks.push(article);
  }
  const latest = rest.filter((article) => !picks.includes(article)).slice(0, 6);
  const remaining = rest.filter(
    (article) => !picks.includes(article) && !latest.includes(article),
  );

  return (
    <div className="py-6 sm:py-8">
      <h1 className="sr-only">Explore Technology. Discover Tomorrow.</h1>
      {lead ? (
        <div
          className={
            picks.length
              ? "grid items-start gap-8 lg:grid-cols-[1.95fr_1fr] lg:gap-10"
              : "max-w-3xl"
          }
        >
          <ArticleCard article={lead} lead />
          {!!picks.length && (
            <aside className="rounded-2xl border border-slate-200 px-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="flex items-center gap-2 border-b-2 py-5 text-xl font-black tracking-tight">
                <span className="h-5 w-1 rounded-full bg-blue-600" />
                Editor’s Picks
              </h2>
              <ol className="divide-y divide-slate-200 dark:divide-slate-700">
                {picks.map((a, i) => (
                  <li key={a.slug} className="flex gap-4 py-5">
                    <span
                      className="shrink-0 whitespace-nowrap text-xl font-black tabular-nums text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    >
                      0{i + 1}
                    </span>
                    <div>
                      <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                        {a.category.title}
                      </p>
                      <Link
                        href={"/article/" + a.slug}
                        className="text-lg font-bold leading-tight tracking-tight hover:text-blue-600"
                      >
                        {a.title}
                      </Link>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        {formatDate(a.publishedAt)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </aside>
          )}
        </div>
      ) : (
        <p>No published articles yet.</p>
      )}
      <Section title="Latest articles" articles={latest} />
      <div className="mt-12">
        <Newsletter />
      </div>
      {categories.map((c) => (
        <Section
          key={c.slug}
          title={c.title}
          href={"/category/" + c.slug}
          articles={remaining
            .filter((a) => a.category.slug === c.slug)
            .slice(0, 3)}
        />
      ))}
      <section className="mt-12">
        <h2 className="text-2xl font-black tracking-tight">
          Browse by category
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={"/category/" + c.slug}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold hover:border-blue-600 dark:border-slate-700"
            >
              {c.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
