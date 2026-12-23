import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { getArticles } from "@/lib/articles";

const team = { name: "TechNovaDaily Editorial Team", slug: "technovadaily-editorial-team", bio: "The editorial team behind TechNovaDaily: clear, practical coverage of artificial intelligence, technology, gadgets and future tech, without hype or fake reviews." };

type Props = { params: Promise<{slug:string}> };

async function profile(slug:string) {
  const articles = (await getArticles()).filter(article => article.authorSlug === slug);
  const first = articles[0];
  if (!first && slug !== team.slug) notFound();
  return { name:first?.authorName || team.name, bio:first?.authorBio || (slug===team.slug ? team.bio : ""), articles };
}

export async function generateStaticParams() {
  const authors = (await getArticles()).map(a=>a.authorSlug).filter(Boolean);
  return [...new Set([team.slug,...authors])].map(slug=>({slug}));
}
export async function generateMetadata({params}: Props):Promise<Metadata> {
  const {slug}=await params;
  const {name,bio}=await profile(slug);
  return {title:name,description:bio || "Articles by "+name,alternates:{canonical:"/author/"+slug}};
}
export default async function AuthorPage({ params }:Props) {
  const author = await profile((await params).slug);
  const {articles}=author;
  return (
    <div className="py-10">
      <h1 className="text-4xl font-black">{author.name}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">{author.bio}</p>
      <h2 className="mt-12 text-3xl font-black">Articles by this author</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
      </div>
    </div>
  );
}
