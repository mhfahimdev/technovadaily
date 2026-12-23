import ReviewNotes from "@/components/ReviewNotes";
import References from "@/components/References";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import Newsletter from "@/components/Newsletter";
import ShareButtons from "@/components/ShareButtons";
import { articleTagHref, articleTags, formatDate, getArticle, getArticles, readingMinutes } from "@/lib/articles";
import RichText, { heading } from "@/components/RichText";
import SanityImage from "@/components/SanityImage";
import { articleImageUrl } from "@/lib/covers";
import { siteOgImage, siteName, siteUrl } from "@/lib/site";

export async function generateStaticParams() {
  return (await getArticles()).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  const url = `/article/${article.slug}`;
  const title = article.seo?.title?.trim() || article.title;
  const description = article.seo?.description?.trim() || article.excerpt;
  const images = [articleImageUrl(article, 630) ?? siteOgImage];
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, images, url, publishedTime: article.publishedAt, modifiedTime: article.updatedAt, authors: [article.authorName] },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  const related = (await getArticles()).filter((item) => item.category.slug === article.category.slug && item.slug !== article.slug).slice(0, 3);
  const headings = (article.body ?? []).filter((block) => block.style === "h2").map(heading).filter(item => item.text);
  const url = `${siteUrl}/article/${article.slug}`;
  const updated = article.updatedAt && article.updatedAt.slice(0, 10) !== article.publishedAt.slice(0, 10);
  const cover = articleImageUrl(article);
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "Article", image: cover && new URL(cover, siteUrl).href, headline: article.title, description: article.excerpt, datePublished: article.publishedAt, dateModified: article.updatedAt ?? article.publishedAt, author: { "@type": "Organization", name: article.authorName }, publisher: { "@type": "Organization", name: siteName }, mainEntityOfPage: url },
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
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">Home</Link> {" / "}
          <Link href={`/category/${article.category.slug}`} className="hover:text-blue-600">{article.category.title}</Link> {" / "}
          <span aria-current="page">{article.title}</span>
        </nav>
        <h1 className="mt-4 text-4xl leading-tight font-black md:text-5xl">{article.title}</h1>
        <p className="mt-4 text-xl leading-relaxed text-slate-600 dark:text-slate-300">{article.excerpt}</p>
        <p className="mt-6 border-y border-slate-200 py-4 text-sm text-slate-500 dark:border-slate-800">
          <Link href={`/author/${article.authorSlug}`} className="font-semibold hover:text-blue-600">{article.authorName}</Link>
          {" · Published "}{formatDate(article.publishedAt)}
          {updated && <> · Updated {formatDate(article.updatedAt!)}</>}
          {" · "}{readingMinutes(article)} min read
        </p>
        <SanityImage articleSlug={article.slug} image={article.mainImage} fallback={article.title} variant="hero" />
        {headings.length > 1 && (
          <nav aria-label="Table of contents" className="mt-8 rounded-2xl bg-slate-50 p-5 dark:bg-slate-900">
            <h2 className="font-black">In this article</h2>
            <ul className="mt-3 space-y-2">
              {headings.map((heading) => <li key={heading.id}><a href={`#${heading.id}`} className="text-blue-600 hover:underline">{heading.text}</a></li>)}
            </ul>
          </nav>
        )}
        <RichText body={article.body} />
        <ReviewNotes article={article} />
        <References slug={article.slug} sources={article.sources} />
        <div className="mt-10 flex flex-wrap gap-2">
          {articleTags(article).map((tag) => <Link key={tag.slug} href={articleTagHref(tag,article)} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold hover:text-blue-600 dark:bg-slate-800">{tag.title}</Link>)}
        </div>
        <ShareButtons title={article.title} url={url} />
        <aside className="mt-10 rounded-2xl border border-slate-200 p-5 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-white">Corrections:</strong> we update articles when facts, prices or plans change and show the updated date above. Spot an error? <Link href="/contact" className="font-semibold text-blue-600">Contact us</Link> with the article title.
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
