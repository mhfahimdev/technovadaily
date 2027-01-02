import Cover from "@/components/Cover";
import Corrections from "@/components/Corrections";
import ArticleBody from "@/components/ArticleBody";
import Newsletter from "@/components/Newsletter";
import ShareButtons from "@/components/ShareButtons";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getReview, getSlugs, readingMinutes } from "@/lib/articles";
import { siteUrl } from "@/lib/site";
import { articleSocialImage, authorEntity, publisherEntity } from "@/lib/seo";

export async function generateStaticParams() {
  return getSlugs("review");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const review = await getReview((await params).slug);
  if (!review) return { title: "Not found", robots: { index: false } };
  const url = `/review/${review.slug}`;
  const title = review.seo?.title || review.title;
  const description = review.seo?.description || review.excerpt;
  const images = [articleSocialImage(review, "review")];
  return { title, description, alternates: { canonical: url }, openGraph: { type: "article", title, description, url, images, publishedTime: review.publishedAt, modifiedTime: review.updatedAt, authors: [review.authorName] }, twitter: { card: "summary_large_image", title, description, images } };
}

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const review = await getReview((await params).slug);
  if (!review) notFound();
  const lists = { Pros: review.pros, Cons: review.cons };
  const jsonLd = { "@context": "https://schema.org", "@type": "Review", headline: review.title,
    description: review.excerpt, datePublished: review.publishedAt, dateModified: review.updatedAt ?? review.publishedAt,
    author: authorEntity(review.authorName, review.authorSlug), publisher: publisherEntity(),
    image: [new URL(articleSocialImage(review, "review").url, siteUrl).href],
    url: `${siteUrl}/review/${review.slug}`,
    itemReviewed: { "@type": "Product", name: review.productName },
    ...(review.rating != null ? { reviewRating: { "@type": "Rating", ratingValue: review.rating, bestRating: 5 } } : {}) };
  return (
    <div className="py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-300">Home</Link>{" / "}
          <Link href="/category/reviews" className="hover:text-blue-600 dark:hover:text-blue-300">Reviews</Link>{" / "}
          <span aria-current="page">{review.title}</span>
        </nav>
        <p className="mt-5"><Link href="/category/reviews" className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold tracking-wide text-[#2563eb] uppercase dark:bg-slate-800 dark:text-[#93c5fd]">Reviews</Link></p>
        <h1 className="mt-3 text-3xl leading-tight font-black tracking-tight text-[#111827] md:text-5xl dark:text-white">{review.title}</h1>
        <p className="mt-4 text-xl leading-relaxed text-slate-600 dark:text-slate-300">{review.excerpt}</p>
        <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-y border-slate-200 py-3 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-xs font-black text-white">TN</span>
          <Link href={`/author/${review.authorSlug}`} className="font-semibold text-[#111827] hover:text-[#2563eb] dark:text-white dark:hover:text-[#93c5fd]">{review.authorName}</Link>
          {" · Published "}{formatDate(review.publishedAt)}{review.updatedAt && review.updatedAt.slice(0,10) !== review.publishedAt.slice(0,10) && <> · Updated {formatDate(review.updatedAt)}</>}{" · "}{readingMinutes(review)} min read
          {review.rating != null && <>{" · "}★ {review.rating}/5</>}
        </p>
        <Cover lead slug={review.slug} title={review.title} image={review.mainImage ?? review.thumbnail} />
        {review.methodology && <section className="mt-8"><h2 className="text-xl font-bold">How we reviewed it</h2><p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{review.methodology}</p></section>}
        <ArticleBody body={review.body} />
        {Object.entries(lists).map(([title, list]) => list?.length ? (
          <section key={title} className="mt-8"><h2 className="text-xl font-bold">{title}</h2><ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-300">{list.map((item) => <li key={item}>{item}</li>)}</ul></section>
        ) : null)}
        {review.verdict && <section className="mt-8 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"><h2 className="text-xl font-bold">Verdict</h2><p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{review.verdict}</p></section>}
        {!!review.corrections?.length && <Corrections corrections={review.corrections} />}
        <Link href="/category/reviews" className="mt-6 inline-block text-sm font-semibold underline">Explore more reviews</Link>
        <ShareButtons title={review.title} url={`${siteUrl}/review/${review.slug}`} />
      </article>
      <div className="mt-14"><Newsletter /></div>
    </div>
  );
}
