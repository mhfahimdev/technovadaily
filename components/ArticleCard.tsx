import SanityImage from "./SanityImage";
import Link from "next/link";
import { Article, formatDate } from "@/lib/articles";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <SanityImage articleSlug={article.slug} image={article.mainImage} fallback={article.title} variant="card" />
      <Link
        href={`/category/${article.category.slug}`}
        className="text-xs font-bold tracking-wide text-blue-600 uppercase"
      >
        {article.category.title}
      </Link>
      <h2 className="mt-2 text-xl leading-snug font-bold text-slate-900 dark:text-white">
        <Link href={`/article/${article.slug}`} className="hover:text-blue-600">
          {article.title}
        </Link>
      </h2>
      <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
        {article.excerpt}
      </p>
      <p className="mt-4 text-sm text-slate-500">
        {article.authorName} · {formatDate(article.publishedAt)}
      </p>
    </article>
  );
}
