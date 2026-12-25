import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { getAuthor } from "@/lib/articles";
import { siteUrl } from "@/lib/site";

const team = { name: "TechNovaDaily Editorial Team", slug: "technovadaily-editorial-team", bio: "The editorial team behind TechNovaDaily: clear, practical coverage of artificial intelligence, technology, gadgets and future tech, without hype or fake reviews." };

export function generateStaticParams() { return [{ slug: team.slug }]; }

async function loadAuthor(slug: string) {
  const data = await getAuthor(slug);
  if (!data && slug !== team.slug) notFound();
  return data ?? { author: team, articles: [], reviews: [] };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { author } = await loadAuthor(slug);
  const description = author.bio || `Articles and reviews by ${author.name} on TechNovaDaily.`;
  return { title: author.name, description, alternates: { canonical: `/author/${slug}` },
    openGraph: { type: "profile", title: author.name, description, url: `/author/${slug}` } };
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { author, articles, reviews } = await loadAuthor(slug);
  const bio = author.bio || (slug === team.slug ? team.bio : undefined);
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: author.name,
    description: bio, url: `${siteUrl}/author/${slug}` };
  return (
    <div className="py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <h1 className="text-4xl font-black">{author.name}</h1>
      {"role" in author && author.role && <p className="mt-2 font-semibold text-slate-500 dark:text-slate-400">{author.role}</p>}
      {bio && <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">{bio}</p>}
      {articles.length > 0 && <>
        <h2 className="mt-12 text-3xl font-black">Articles by this author</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      </>}
      {reviews.length > 0 && <>
        <h2 className="mt-12 text-3xl font-black">Reviews by this author</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => <ArticleCard key={review.slug} article={review} />)}
        </div>
      </>}
      {!articles.length && !reviews.length && <p className="mt-8 text-slate-500 dark:text-slate-400">No published articles or reviews yet.</p>}
    </div>
  );
}
