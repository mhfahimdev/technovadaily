import { getArticles, type SearchArticle } from "@/lib/articles";

export const revalidate = 300;

export async function GET() {
  try {
    const articles: SearchArticle[] = (await getArticles()).slice(0, 100).map((article) => ({
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt,
      category: article.category,
      featured: article.featured,
    }));
    return Response.json(
      { articles },
      { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    );
  } catch {
    return Response.json({ articles: [] }, { status: 503 });
  }
}
