import Cover from "./Cover";
import CategoryPill from "./CategoryPill";
import Link from "next/link";
import { type Article, formatDate } from "@/lib/articles";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex h-full flex-col">
      <Cover slug={article.slug} image={article.thumbnail?.url ? article.thumbnail : article.mainImage} />
      <CategoryPill slug={article.category.slug} title={article.category.title} />
      <h2 className="mt-2 text-xl leading-snug font-bold text-slate-900 dark:text-white">
        <Link prefetch={false} href={article.href ?? `/article/${article.slug}`} className="hover:text-blue-600 dark:hover:text-blue-300">
          {article.title}
        </Link>
      </h2>
      <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
        {article.excerpt}
      </p>
      <p className="mt-auto pt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
        {article.authorName} · <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>{article.rating != null && ` · ★ ${article.rating}/5`}
      </p>
    </article>
  );
}
