import Cover from "@/components/Cover";
import { frame, external } from "@/lib/media";
import ArticleBody from "@/components/ArticleBody";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import Newsletter from "@/components/Newsletter";
import ShareButtons from "@/components/ShareButtons";
import { articleTags, formatDate, getArticle, getArticles, getArticlesByCategory, readingMinutes } from "@/lib/articles";
import { siteName, siteUrl } from "@/lib/site";

export async function generateStaticParams() {
  return (await getArticles()).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return { title: "Not found", robots: { index: false } };
  const url = `/article/${article.slug}`;
  const title = article.seo?.title || article.title;
  const description = article.seo?.description || article.excerpt;
  const images = [frame(article.mainImage ?? article.thumbnail)?.src || "/opengraph-image"];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, images, url, publishedTime: article.publishedAt, modifiedTime: article.updatedAt, authors: [article.authorName] },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  const related = (await getArticlesByCategory(article.category.slug)).filter((item) => item.slug !== article.slug).slice(0, 3);
  const url = `${siteUrl}/article/${article.slug}`;
  const updated = article.updatedAt && article.updatedAt.slice(0, 10) !== article.publishedAt.slice(0, 10);
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "Article", headline: article.title, image: frame(article.mainImage ?? article.thumbnail)?.src || siteUrl + "/opengraph-image", description: article.excerpt, datePublished: article.publishedAt, dateModified: article.updatedAt ?? article.publishedAt, author: { "@type": "Organization", name: article.authorName }, publisher: { "@type": "Organization", name: siteName }, mainEntityOfPage: url },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: article.category.title, item: `${siteUrl}/category/${article.category.slug}` },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ] },
  ];

  return (
    <div className="py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-300">Home</Link> {" / "}
          <Link href={`/category/${article.category.slug}`} className="hover:text-blue-600 dark:hover:text-blue-300">{article.category.title}</Link> {" / "}
          <span aria-current="page">{article.title}</span>
        </nav>
        <p className="mt-5"><Link href={`/category/${article.category.slug}`} className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold tracking-wide text-[#2563eb] dark:text-[#93c5fd] uppercase dark:bg-slate-800">{article.category.title}</Link></p>
        <h1 className="mt-3 text-3xl leading-tight font-black tracking-tight text-[#111827] md:text-5xl dark:text-white">{article.title}</h1>
        <p className="mt-4 text-xl leading-relaxed text-slate-600 dark:text-slate-300">{article.excerpt}</p>
        <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-y border-slate-200 py-3 text-sm text-slate-500 dark:border-slate-800">
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-xs font-black text-white">TN</span><Link href={`/author/${article.authorSlug}`} className="font-semibold text-[#111827] hover:text-[#2563eb] dark:hover:text-[#93c5fd] dark:text-white">{article.authorName}</Link>
          {" · Published "}{formatDate(article.publishedAt)}
          {updated && <> · Updated {formatDate(article.updatedAt!)}</>}
          {" · "}{readingMinutes(article)} min read
        </p>
        <Cover lead image={article.mainImage ?? article.thumbnail} />
        <ArticleBody body={article.body} />
        {!!article.sources?.length && <section className="mt-8 wrap-anywhere">
          <h2 className="text-xl font-bold">References</h2>
          <ol className="list-decimal space-y-2 pl-5">{article.sources.map(source =>
            <li key={source._key}>
              {external(source.url) ? <a className="underline" href={external(source.url)} rel="noopener noreferrer">{source.title}</a> : source.title}
              {" · "}{source.publisher}
              {source.publicationDate && " · Published " + source.publicationDate}
              {source.accessDate && " · Accessed " + source.accessDate}
            </li>)}</ol>
        </section>}
        <div className="mt-10 flex flex-wrap gap-2">
          {articleTags(article).map((tag) => <Link key={tag.slug} href={`/tag/${tag.slug}`} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-300 dark:bg-slate-800">{tag.title}</Link>)}
        </div>
        <ShareButtons title={article.title} url={url} />
        <aside className="mt-10 rounded-2xl border border-slate-200 p-5 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-white">Corrections:</strong> we update articles when facts, prices or plans change and show the updated date above. Spot an error? <Link href="/contact" className="font-semibold text-blue-600 dark:text-blue-300">Contact us</Link> with the article title.
        </aside>
      </article>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-3xl font-black">Related articles</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">{related.map((item) => <ArticleCard key={item.slug} article={item} />)}</div>
        </section>
      )}
      <div className="mt-14"><Newsletter /></div>
    </div>
  );
}
