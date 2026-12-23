import { trendingArticles } from "@/lib/trending";
import DirectoryPreview from "@/components/DirectoryPreview";
import SanityImage from "@/components/SanityImage";
import type { Metadata } from "next";
import Link from "next/link";
import Newsletter from "@/components/Newsletter";
import Section from "@/components/Section";
import { categories, formatDate, getArticles, homeStories } from "@/lib/articles";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const articles = await getArticles();
  const { lead, latest, picks, byCategory } = homeStories(articles);
  const trending = await trendingArticles(articles);

  return (
    <div className="py-7 md:py-10">
      <section className="text-center">
        <p className="font-bold tracking-wide text-blue-600 uppercase">AI · Technology · Gadgets</p>
        <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">
          Explore Technology. Discover Tomorrow.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          Clear, practical guides and news about artificial intelligence, gadgets, reviews and future tech.
        </p>
      </section>
      {lead && (
        <section className="mt-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 md:p-8 dark:border-slate-800 dark:bg-slate-900">
          <SanityImage articleSlug={lead.slug} image={lead.mainImage} fallback={lead.title} variant="hero" />
          <div className="only:lg:col-span-2">
            <Link
              href={`/category/${lead.category.slug}`}
              className="text-sm font-bold tracking-wide text-blue-600 uppercase"
            >
              {lead.category.title}
            </Link>
            <h2 className="mt-3 max-w-3xl text-3xl font-black md:text-4xl">
              <Link href={`/article/${lead.slug}`} className="hover:text-blue-600">
                {lead.title}
              </Link>
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">{lead.excerpt}</p>
            <p className="mt-5 text-sm text-slate-500">
              {lead.authorName} · {formatDate(lead.publishedAt)}
            </p>
          </div>
        </section>
      )}
      {trending.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-black">Trending Now</h2>
          <p className="mt-1 text-sm">Most viewed over the last seven days</p>
          <ol className="mt-4 grid gap-5 md:grid-cols-3">
            {trending.map((item, i) => (
              <li key={item.slug} className="flex gap-3">
                <span className="text-xl font-black text-blue-600">{i + 1}</span>
                <Link className="font-semibold hover:underline" href={`/article/${item.slug}`}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
      {!lead && <p className="mt-10 text-center">No articles have been published yet.</p>}
      <Section title="Latest articles" articles={latest} />
      <Section title="Editor's Picks" articles={picks} />
      <Section title="Latest AI News" href="/category/ai-news" articles={byCategory("ai-news")} />
      <Section title="Technology News" href="/category/tech-news" articles={byCategory("tech-news")} />
      <Section title="New Gadgets" href="/category/gadgets" articles={byCategory("gadgets")} />
      <Section title="Future Tech" href="/category/future-tech" articles={byCategory("future-tech")} />
      <DirectoryPreview />
      <Section title="AI Tools articles" href="/category/ai-tools" articles={byCategory("ai-tools")} />
      <Section title="Reviews and Comparisons" articles={byCategory("reviews", "comparisons")} />
      <Section title="Latest Guides" href="/category/guides" articles={byCategory("guides")} />
      <section className="mt-14">
        <h2 className="text-3xl font-black">Browse by category</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="rounded-full border border-slate-300 px-5 py-2 font-semibold hover:border-blue-600 hover:text-blue-600 dark:border-slate-700"
            >
              {category.title}
            </Link>
          ))}
        </div>
      </section>
      <div className="mt-14">
        <Newsletter />
      </div>
    </div>
  );
}
