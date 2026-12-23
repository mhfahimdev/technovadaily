export type Category = {
  title: string;
  slug: string;
};

export type ArticleBlock = {
  _key: string;
  style?: string;
  children?: { _key: string; text: string }[];
};

export type Article = {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  category: Category;
  authorName: string;
  body?: ArticleBlock[];
};

export const categories: Category[] = [
  { title: "AI News", slug: "ai-news" },
  { title: "Tech News", slug: "tech-news" },
  { title: "Gadgets", slug: "gadgets" },
  { title: "Reviews", slug: "reviews" },
  { title: "AI Tools", slug: "ai-tools" },
  { title: "Guides", slug: "guides" },
  { title: "Comparisons", slug: "comparisons" },
  { title: "Future Tech", slug: "future-tech" },
];

const projectId = "ig5u74lb";
const dataset = "production";

async function query<T>(groq: string): Promise<T> {
  const url = `https://${projectId}.apicdn.sanity.io/v2024-01-01/data/query/${dataset}?query=${encodeURIComponent(groq)}`;
  const response = await fetch(url, { next: { revalidate: 300 } });
  if (!response.ok) {
    throw new Error("Articles could not be loaded.");
  }
  const data = (await response.json()) as { result: T };
  return data.result;
}

const articleFields = `
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  "category": {
    "title": category->title,
    "slug": category->slug.current
  },
  "authorName": author->name
`;

export function getArticles() {
  return query<Article[]>(
    `*[_type == "article" && status == "published"] | order(publishedAt desc) { ${articleFields} }`,
  );
}

export function getArticlesByCategory(slug: string) {
  return query<Article[]>(
    `*[_type == "article" && status == "published" && category->slug.current == "${slug}"] | order(publishedAt desc) { ${articleFields} }`,
  );
}

export async function getArticle(slug: string) {
  const articles = await query<Article[]>(
    `*[_type == "article" && status == "published" && slug.current == "${slug}"] { ${articleFields}, body }`,
  );
  return articles[0] ?? null;
}

export function searchArticles(articles: Article[], term: string) {
  const words = term.toLowerCase().split(/\s+/).filter(Boolean);
  return articles.filter((article) => {
    const text = `${article.title} ${article.excerpt} ${article.category.title}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}
