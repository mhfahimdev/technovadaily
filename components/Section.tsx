import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/lib/articles";
export default function Section({ title, href, articles }: { title: string; href?: string; articles: Article[] }) {
  if (!articles.length) return null;
  return (
    <section className="mt-10 border-t-[3px] border-[#111827] pt-4 dark:border-white">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#111827] md:text-[1.55rem] dark:text-white">{title}</h2>
        {href && <Link href={href} className="font-semibold text-blue-600 dark:text-blue-300">View all →</Link>}
      </div>
      <div className="mt-6 grid gap-[26px] sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
      </div>
    </section>
  );
}
