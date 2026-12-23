import starterTools from "@/content/tools.json";
import type { CmsImage } from "./media";
import { getSanityConfig } from "./env";

export type Category = {
  title: string;
  slug: string;
};

export type ArticleBlock = {
  _type: string;
  _key: string;
  style?: string;
  children?: { _key: string; text: string }[];
};

export type Article = {
  featured?: boolean;
  sources?: {title: string; url: string}[];
  mainImage?: CmsImage;
  seo?: { title?: string; description?: string };
  readingTime?: number;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  category: Category;
  tags?: Tag[];
  authorBio?: string;
  methodology?: string;
  pros?: string[];
  cons?: string[];
  verdict?: string;
  authorName: string;
  authorSlug: string;
  updatedAt?: string;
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

async function query<T>(groq: string, params: Record<string, string> = {}): Promise<T> {
  const { projectId, dataset } = getSanityConfig();
  const url = new URL(`https://${projectId}.apicdn.sanity.io/v2024-01-01/data/query/${dataset}`);
  url.searchParams.set("query", groq);
  for (const [name, value] of Object.entries(params)) {
    url.searchParams.set(`$${name}`, JSON.stringify(value));
  }
  const response = await fetch(url, { next: { revalidate: 300 } });
  if (!response.ok) {
    throw new Error("Articles could not be loaded.");
  }
  const data = (await response.json()) as { result: T };
  return data.result;
}

const articleFields = `
  featured, mainImage, readingTime,
  title,
  "slug": slug.current,
  excerpt,
  "publishedAt": coalesce(publishedAt, _createdAt),
  "authorBio": author->bio,
  "tags": tags[]->{title, "slug": slug.current},
  "category": select(_type == "review" => {"title": "Reviews", "slug": "reviews"}, {
    "title": category->title,
    "slug": category->slug.current
  }),
  "authorName": author->name,
  "authorSlug": author->slug.current,
  "updatedAt": coalesce(updatedAt, _updatedAt)
`;

const published = `_type in ["article", "review"] && status == "published" && defined(slug.current)`;

export function getArticles() {
  return query<Article[]>(
    `*[${published}] | order(publishedAt desc) { ${articleFields} }`,
  );
}

export function getArticlesByCategory(slug: string) {
  return query<Article[]>(
    `*[${published} && select(_type == "review" => "reviews", category->slug.current) == $slug] | order(publishedAt desc) { ${articleFields} }`,
    { slug },
  );
}

export async function getArticle(slug: string) {
  const articles = await query<Article[]>(
    `*[${published} && slug.current == $slug] { ${articleFields}, body, seo, sources, methodology, pros, cons, verdict }`,
    { slug },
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

export type Tag = { title: string; slug: string };

const tagRules: { tag: Tag; words: string[] }[] = [
  { tag: { title: "Artificial Intelligence", slug: "artificial-intelligence" }, words: ["ai", "chatgpt", "gemini", "claude", "agent"] },
  { tag: { title: "AI Tools", slug: "ai-tools" }, words: ["ai tools", "image generators", "note-taking"] },
  { tag: { title: "Gadgets", slug: "gadgets" }, words: ["smartphone", "earbuds", "gadgets", "smart home"] },
  { tag: { title: "Guides", slug: "guides" }, words: ["how to", "beginner", "guide", "explained"] },
  { tag: { title: "Future Tech", slug: "future-tech" }, words: ["future", "robots", "satellite", "2027"] },
];

export const tags = tagRules.map((rule) => rule.tag);

export function publishedTags(articles: Article[]) {
  const editorial = articles.flatMap(item => item.tags ?? []).filter(t => t?.slug && t.title);
  return [...new Map([...tags, ...editorial].map(tag => [tag.slug,tag])).values()];
}

export function articleTags(article: Article): Tag[] {
  const editorial = article.tags?.filter(tag => tag?.slug && tag.title);
  if (editorial?.length) return editorial;
  const text = `${article.title} ${article.excerpt} ${article.category.title}`.toLowerCase();
  const matches = (word: string) => new RegExp(`(^|[^a-z0-9])${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`).test(text);
  const found = tagRules.filter((rule) => rule.words.some(matches)).map((rule) => rule.tag);
  return found.length ? found : [{ title: article.category.title, slug: article.category.slug }];
}

export function articleTagHref(tag: Tag, article?: Article) {
  return article?.tags?.some(item => item?.slug === tag.slug) || tags.some(item => item.slug === tag.slug)
    ? `/tag/${tag.slug}`
    : `/category/${tag.slug}`;
}

export function readingMinutes(article: Article) {
  if (article.readingTime && article.readingTime >= 1) return article.readingTime;
  const words = (article.body ?? []).flatMap((block) => block.children ?? []).map((child) => child.text).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function headingId(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function paginate<T>(items: T[], page: number, perPage = 9) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(1, Number.isInteger(page) ? page : 1), totalPages);
  return { items: items.slice((current - 1) * perPage, current * perPage), current, totalPages };
}

export type Tool = {
  title: string;
  slug: string;
  excerpt: string;
  logo?: CmsImage;
  website?: string;
  pricing?: string;
  features?: string[];
  useCases?: string[];
  category?: string;
};

export async function getTools() {
  const tools = await query<Tool[]>(`*[_type == "aiTool" && status == "published" && defined(slug.current)]
    | order(coalesce(featured, false) desc, title asc) {
      title, "slug": slug.current, excerpt, logo, website, pricing, features, useCases, "category": category->title
    }`);
  // Once editors publish tools, Sanity controls the entire directory.
  return tools.length ? tools : starterTools;
}

export function filterTools(tools: Tool[], term = "", pricing = "") {
  const words = term.toLowerCase().split(/\s+/).filter(Boolean);
  return tools.filter(tool => {
    const text = [tool.title, tool.excerpt, tool.category, ...(tool.features ?? []), ...(tool.useCases ?? [])].join(" ").toLowerCase();
    return (!pricing || tool.pricing === pricing) && words.every(word => text.includes(word));
  });
}

export function homeStories(articles: Article[]) {
  const lead = articles.find(item => item.featured) ?? articles[0];
  const rest = articles.filter(item => item !== lead);
  const latest = rest.slice(0, 6);
  const remaining = rest.slice(6);
  const picks = remaining.filter(item => item.featured || ["guides", "comparisons", "ai-tools"].includes(item.category.slug))
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, 3);
  const byCategory = (...slugs: string[]) => remaining.filter(item => !picks.includes(item) && slugs.includes(item.category.slug)).slice(0, 3);
  return { lead, latest, picks, byCategory };
}
