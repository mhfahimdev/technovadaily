import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/lib/articles";
export default function Section({ title, href, articles }: { title: string; href?: string; articles: Article[] }) {
  if (!articles.length) return null;
  return (
    <section className="mt-14">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-3xl font-black">{title}</h2>
        {href && <Link href={href} className="font-semibold text-blue-600">View all</Link>}
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
      </div>
    </section>
  );
}
