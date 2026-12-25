import Cover from "./Cover";
import Link from "next/link";
import { Article, formatDate } from "@/lib/articles";
import { SaveButton } from "./Bookmarks";

export default function ArticleCard({
  article,
  lead = false,
}: {
  article: Article;
  lead?: boolean;
}) {
  const { slug, title, category, thumbnail, mainImage } = article;
  const image = lead
    ? (mainImage ?? thumbnail)
    : thumbnail?.url
      ? thumbnail
      : mainImage;
  return (
    <article className="min-w-0 md:only:grid md:only:grid-cols-2 md:only:gap-x-6 md:only:[&>figure]:row-span-4">
      <Cover lead={lead} image={image} slug={slug} />
      <div className="flex items-center justify-between gap-2">
        <Link
          prefetch={false}
          href={"/category/" + category.slug}
          className="text-xs font-extrabold tracking-widest text-blue-700 uppercase dark:text-blue-400"
        >
          {category.title}
        </Link>
        <SaveButton slug={slug} title={title} />
      </div>
      <h2
        className={
          lead
            ? "mt-2 text-3xl font-black leading-[1.1] tracking-tight sm:text-4xl xl:text-[44px]"
            : "mt-2 text-xl leading-tight font-extrabold tracking-tight"
        }
      >
        <Link
          prefetch={false}
          href={"/article/" + slug}
          className="hover:text-blue-600 dark:hover:text-blue-400"
        >
          {title}
        </Link>
      </h2>
      <p
        className={
          "mt-3 leading-relaxed text-slate-600 dark:text-slate-300 " +
          (lead ? "text-lg" : "line-clamp-3 text-[15px]")
        }
      >
        {article.excerpt}
      </p>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
        <strong>{article.authorName}</strong> ·{" "}
        {formatDate(article.publishedAt)}
        {article.readingTime ? " · " + article.readingTime + " min read" : ""}
      </p>
    </article>
  );
}
