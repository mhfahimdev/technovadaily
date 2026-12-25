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
  const trending = articles.filter((article) => article !== lead).slice(0, 5);
  const byCategory = (slug: string, count = 3) => articles.filter((a) => a.category.slug === slug).slice(0, count);
  const editorPicks = articles.filter((a) => ["guides", "comparisons", "ai-tools"].includes(a.category.slug)).slice(0, 3);
  const reviewsComparisons = articles.filter((a) => ["reviews", "comparisons"].includes(a.category.slug)).slice(0, 3);

  return (
    <div className="py-8 md:py-10">
      <section className="text-center">
        <p className="text-xs font-bold tracking-[0.2em] text-[#2563eb] dark:text-[#93c5fd] uppercase">AI · Technology · Gadgets</p>
        <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-black tracking-tight text-[#111827] md:text-5xl dark:text-white">Explore Technology. Discover Tomorrow.</h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 md:text-lg dark:text-slate-300">Clear, practical guides and news about artificial intelligence, gadgets, reviews and future tech.</p>
      </section>
      {lead && (
        <section className="mt-8 grid items-start gap-8 md:grid-cols-[1.9fr_1fr]">
          <div>
            <Link href={`/category/${lead.category.slug}`} className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold tracking-wide text-[#2563eb] dark:text-[#93c5fd] uppercase dark:bg-slate-800">{lead.category.title}</Link>
            <h2 className="mt-3 text-3xl leading-tight font-black tracking-tight text-[#111827] md:text-4xl dark:text-white"><Link href={`/article/${lead.slug}`} className="hover:text-[#2563eb] dark:hover:text-[#93c5fd]">{lead.title}</Link></h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 md:text-lg dark:text-slate-300">{lead.excerpt}</p>
            <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">{lead.authorName} · {formatDate(lead.publishedAt)}</p>
            <Link href={`/article/${lead.slug}`} className="mt-5 inline-block rounded-full bg-[#2563eb] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700">Read story</Link>
          </div>
          <Cover lead image={lead.mainImage ?? lead.thumbnail} />
        </section>
      )}
      <section className="mt-10 rounded-[18px] border border-slate-200 p-5 dark:border-slate-800">
        <h2 className=" border-[#2563eb] pl-3 text-2xl font-black tracking-tight text-[#111827] md:text-3xl dark:text-white">Trending Now</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {trending.map((article, index) => (
            <li key={article.slug} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <span aria-hidden="true" className="text-3xl leading-none font-black text-blue-200 dark:text-blue-400">{index + 1}</span>
              <div>
                <Link href={`/category/${article.category.slug}`} className="text-[11px] font-bold tracking-wide text-[#2563eb] dark:text-[#93c5fd] uppercase">{article.category.title}</Link>
                <h3 className="mt-1 leading-snug font-bold text-[#111827] dark:text-white"><Link href={`/article/${article.slug}`} className="hover:text-[#2563eb] dark:hover:text-[#93c5fd]">{article.title}</Link></h3>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <Section title="Latest AI News" href="/category/ai-news" articles={byCategory("ai-news")} />
      <Section title="Technology News" href="/category/tech-news" articles={byCategory("tech-news")} />
      <Section title="New Gadgets" href="/category/gadgets" articles={byCategory("gadgets")} />
      <Section title="Editor's Picks" articles={editorPicks} />
      <Section title="AI Tools" href="/category/ai-tools" articles={byCategory("ai-tools")} />
      <Section title="Reviews and Comparisons" articles={reviewsComparisons} />
      <Section title="Latest Guides" href="/category/guides" articles={byCategory("guides")} />
      <section className="mt-10 border-t-[3px] border-[#111827] pt-4 dark:border-white">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#111827] dark:text-white">Browse by category</h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-[#2563eb] hover:text-[#2563eb] dark:hover:text-[#93c5fd] dark:border-slate-700 dark:bg-slate-900">{category.title}</Link>
          ))}
        </div>
      </section>
      <div className="mt-12"><Newsletter /></div>
    </div>
  );
}
