import Cover from "@/components/Cover";
import type { Metadata } from "next";
import Link from "next/link";
import Newsletter from "@/components/Newsletter";
import Section from "@/components/Section";
import { categories, formatDate, getArticles } from "@/lib/articles";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const articles = await getArticles();
  const lead = articles.find((article) => article.featured) ?? articles[0];
  const rest = articles.filter((article) => article !== lead);
  const byCategory = (slug: string, count = 3) => articles.filter((a) => a.category.slug === slug).slice(0, count);
  const editorPicks = articles.filter((a) => ["guides", "comparisons", "ai-tools"].includes(a.category.slug)).slice(0, 3);
  const reviewsComparisons = articles.filter((a) => ["reviews", "comparisons"].includes(a.category.slug)).slice(0, 3);

  return (
    <div className="py-10">
      <section className="text-center">
        <p className="font-bold tracking-wide text-blue-600 uppercase">AI · Technology · Gadgets</p>
        <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">Explore Technology. Discover Tomorrow.</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">Clear, practical guides and news about artificial intelligence, gadgets, reviews and future tech.</p>
      </section>
      {lead && (
        <section className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 md:p-10 dark:border-slate-800 dark:bg-slate-900">
          <Cover lead image={lead.mainImage ?? lead.thumbnail} />
          <Link href={`/category/${lead.category.slug}`} className="text-sm font-bold tracking-wide text-blue-600 uppercase">{lead.category.title}</Link>
          <h2 className="mt-3 max-w-3xl text-3xl font-black md:text-5xl"><Link href={`/article/${lead.slug}`} className="hover:text-blue-600">{lead.title}</Link></h2>
          <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">{lead.excerpt}</p>
          <p className="mt-5 text-sm text-slate-500">{lead.authorName} · {formatDate(lead.publishedAt)}</p>
        </section>
      )}
      <Section title="Latest articles" articles={rest.slice(0, 6)} />
      <Section title="Editor's Picks" articles={editorPicks} />
      <Section title="Latest AI News" href="/category/ai-news" articles={byCategory("ai-news")} />
      <Section title="Technology News" href="/category/tech-news" articles={byCategory("tech-news")} />
      <Section title="New Gadgets" href="/category/gadgets" articles={byCategory("gadgets")} />
      <Section title="AI Tools" href="/category/ai-tools" articles={byCategory("ai-tools")} />
      <Section title="Reviews and Comparisons" articles={reviewsComparisons} />
      <Section title="Latest Guides" href="/category/guides" articles={byCategory("guides")} />
      <section className="mt-14">
        <h2 className="text-3xl font-black">Browse by category</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="rounded-full border border-slate-300 px-5 py-2 font-semibold hover:border-blue-600 hover:text-blue-600 dark:border-slate-700">{category.title}</Link>
          ))}
        </div>
      </section>
      <div className="mt-14"><Newsletter /></div>
    </div>
  );
}
