import type { PortableTextBlock } from "@portabletext/types";
import { getSanityConfig } from "./env";

export type Category = {
  title: string;
  slug: string;
};

export type ArticleImage = {
  _type: "imageWithAlt";
  url: string;
  alt: string;
  credit?: string;
  sourceUrl?: string;
  crop?: {left:number; right:number; top:number; bottom:number};
  hotspot?: {x:number; y:number};
  caption?: string;
  width: number;
  height: number;
};

export type ArticleBlock = (PortableTextBlock & { _type: "block" }) | ArticleImage;

export type Article = {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  category: Category;
  authorName: string;
  authorSlug: string;
  authorBio?: string;
  tags?: Tag[];
  featured?: boolean;
  readingTime?: number;
  seo?: { title?: string; description?: string };
  thumbnail?: ArticleImage;
  mainImage?: ArticleImage;
  updatedAt?: string;
  corrections?: { _key:string; date?:string; note:string }[];
  sources?: { _key:string; title:string; publisher:string; url:string; publicationDate?:string; accessDate?:string }[];
  body?: ArticleBlock[];
  href?: string;
  rating?: number;
};

export type Review = Article & {
  productName: string;
  methodology?: string;
  pros?: string[];
  cons?: string[];
  verdict?: string;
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

export async function query<T>(groq: string, params: Record<string, string | number> = {}): Promise<T> {
  const { projectId, dataset } = getSanityConfig();
  const url = new URL(`https://${projectId}.apicdn.sanity.io/v2024-01-01/data/query/${dataset}`);
  url.searchParams.set("perspective", "published");
  url.searchParams.set("query", groq);
  for (const [name, value] of Object.entries(params)) {
    url.searchParams.set(`$${name}`, JSON.stringify(value));
  }
  const response = await fetch(url, { next: { revalidate: 300 }, signal: AbortSignal.timeout(10000) });
  if (!response.ok) {
    throw new Error("Articles could not be loaded.");
  }
  const data: unknown = await response.json();
  if (!data || typeof data !== "object" || !("result" in data)) throw new Error("Articles could not be loaded.");
  return (data as { result: T }).result;
}

const published = `_type == "article" && status == "published" &&
  dateTime(publishedAt) <= dateTime(now()) && defined(slug.current) &&
  defined(author->slug.current) && defined(category->slug.current)`;

export const imageFields = `_type, _key, alt, caption, credit, sourceUrl, crop, hotspot, "url": asset->url,
  "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height`;

const articleFields = `
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  "category": {
    "title": category->title,
    "slug": category->slug.current
  },
  "authorName": author->name,
  "authorSlug": author->slug.current,
  "authorBio": author->bio,
  "tags": tags[defined(@->slug.current) && defined(@->title)]->{title, "slug": slug.current},
  featured, readingTime,
  mainImage { ${imageFields} }, thumbnail { ${imageFields} },
  updatedAt
`;

const validArticle = (a: Article) => Boolean(a?.title && a.slug && a.excerpt && a.publishedAt && a.category?.slug && a.authorName && a.authorSlug);

export const clampLimit = (limit: number, max = 200) =>
  Number.isSafeInteger(limit) ? Math.min(Math.max(1, limit), max) : max;
const slice = (limit: number, offset = 0) => {
  const start = Number.isSafeInteger(offset) && offset > 0 ? offset : 0;
  return `[${start}...${start + clampLimit(limit)}]`;
};
export const dedupeBySlug = <T extends { slug: string }>(items: T[]) =>
  [...new Map(items.filter((item) => item?.slug).map((item) => [item.slug, item])).values()];
const validList = (articles: Article[]) =>
  dedupeBySlug(Array.isArray(articles) ? articles.filter(validArticle) : []);

export async function getArticles(limit = 100, offset = 0) {
  return validList(await query<Article[]>(
    `*[${published}] | order(dateTime(publishedAt) desc, _id asc) ${slice(limit, offset)} { ${articleFields} }`,
  ));
}

export async function getArticlesByCategory(slug: string, limit = 100, offset = 0) {
  return validList(await query<Article[]>(
    `*[${published} && category->slug.current == $slug] | order(dateTime(publishedAt) desc, _id asc) ${slice(limit, offset)} { ${articleFields} }`,
    { slug },
  ));
}

export async function getHomepage() {
  const section = (slugs: string[], count: number) =>
    `*[${published} && category->slug.current in [${slugs.map((slug) => `"${slug}"`).join(",")}]] | order(dateTime(publishedAt) desc, _id asc) [0...${count}] { ${articleFields} }`;
  const data = await query<Record<string, Article[]>>(`{
    "featured": *[${published} && featured == true] | order(dateTime(publishedAt) desc, _id asc) [0...1] { ${articleFields} },
    "latest": *[${published}] | order(dateTime(publishedAt) desc, _id asc) [0...6] { ${articleFields} },
    ${categories.map((c) => `"cat_${c.slug.replaceAll("-", "_")}": ${section([c.slug], 3)}`).join(", ")},
    "editorPicks": ${section(["guides", "comparisons", "ai-tools"], 3)},
    "reviewsComparisons": ${section(["reviews", "comparisons"], 3)}
  }`);
  const lead = validList(data?.featured ?? [])[0] ?? validList(data?.latest ?? [])[0];
  return {
    lead,
    trending: validList(data?.latest ?? []).filter((a) => a.slug !== lead?.slug).slice(0, 5),
    byCategory: (slug: string) => validList(data?.[`cat_${slug.replaceAll("-", "_")}`] ?? []),
    editorPicks: validList(data?.editorPicks ?? []),
    reviewsComparisons: validList(data?.reviewsComparisons ?? []),
  };
}

export async function getSlugs(type: "article" | "review") {
  const filter = type === "article" ? published : publishedReview;
  const rows = await query<{ slug: string }[]>(`*[${filter}] { "slug": slug.current }`);
  return dedupeBySlug(Array.isArray(rows) ? rows : []);
}

export async function getArticle(slug: string) {
  const articles = await query<Article[]>(
    `*[${published} && slug.current == $slug][0...1] { ${articleFields}, seo, corrections[]{_key,date,note}, sources[]{_key,title,publisher,url,publicationDate,accessDate},
      body[]{..., _type == "imageWithAlt" => { ${imageFields} }}
    }`,
    { slug },
  );
  return Array.isArray(articles) && articles[0] && validArticle(articles[0]) ? articles[0] : null;
}

const publishedReview = `_type == "review" && status == "published" &&
  dateTime(publishedAt) <= dateTime(now()) && defined(slug.current) &&
  defined(author->slug.current)`;

const toReview = (review: Review): Review => ({
  ...review,
  category: review.category?.slug ? review.category : { title: "Reviews", slug: "reviews" },
  href: `/review/${review.slug}`,
});

const validReviews = (reviews: Review[]) => dedupeBySlug(
  (Array.isArray(reviews) ? reviews : []).filter((r) => r?.title && r.slug && r.excerpt && r.publishedAt && r.authorName && r.authorSlug),
).map(toReview);

export async function getReviews(limit = 100, offset = 0) {
  return validReviews(await query<Review[]>(
    `*[${publishedReview}] | order(dateTime(publishedAt) desc, _id asc) ${slice(limit, offset)} { ${articleFields}, productName, rating }`,
  ));
}

export type Author = { name: string; slug: string; bio?: string; role?: string; image?: ArticleImage; socialLinks?: { label: string; url: string }[] };

export async function getAuthor(slug: string) {
  const data = await query<{ author: Author | null; articles: Article[]; reviews: Review[] }>(`{
    "author": *[_type == "author" && slug.current == $slug][0] {
      name, "slug": slug.current, bio, role, image { ${imageFields} }, socialLinks[]{label, url}
    },
    "articles": *[${published} && author->slug.current == $slug] | order(dateTime(publishedAt) desc, _id asc) [0...24] { ${articleFields} },
    "reviews": *[${publishedReview} && author->slug.current == $slug] | order(dateTime(publishedAt) desc, _id asc) [0...24] { ${articleFields}, productName, rating }
  }`, { slug });
  if (!data?.author?.name || !data.author.slug) return null;
  return { author: data.author, articles: validList(data.articles ?? []), reviews: validReviews(data.reviews ?? []) };
}

export async function getCategoryPage(slug: string, page: number, sort: string, perPage = 9) {
  const order = sort === "oldest" ? "asc" : "desc";
  const filter = slug === "reviews"
    ? `((${published} && category->slug.current == $slug) || (${publishedReview}))`
    : `(${published} && category->slug.current == $slug)`;
  const current = Number.isSafeInteger(page) && page > 0 ? page : 1;
  const data = await query<{ total: number; items: (Article & { _type: string })[] }>(`{
    "total": count(*[${filter}]),
    "items": *[${filter}] | order(dateTime(publishedAt) ${order}, _id asc) ${slice(perPage, (current - 1) * perPage)} {
      _type, ${articleFields}, productName, rating
    }
  }`, { slug });
  const items = dedupeBySlug((data?.items ?? []).filter((i) => validArticle(i) || (i._type === "review" && i.title && i.slug && i.excerpt && i.publishedAt && i.authorName)))
    .map((item) => item._type === "review" ? toReview(item as unknown as Review) : item);
  return { items, total: data?.total ?? items.length, current, totalPages: Math.max(1, Math.ceil((data?.total ?? 0) / perPage)) };
}

export async function getSitemapData() {
  const data = await query<{
    articles: { slug: string; publishedAt: string; updatedAt?: string; authorSlug: string; tags?: Tag[]; title: string; excerpt: string; category: Category }[];
    reviews: { slug: string; publishedAt: string; updatedAt?: string; authorSlug: string }[];
  }>(`{
    "articles": *[${published}] { "slug": slug.current, publishedAt, updatedAt, title, excerpt,
      "authorSlug": author->slug.current, "category": {"title": category->title, "slug": category->slug.current},
      "tags": tags[defined(@->slug.current)]->{title, "slug": slug.current} },
    "reviews": *[${publishedReview}] { "slug": slug.current, publishedAt, updatedAt, "authorSlug": author->slug.current }
  }`);
  return { articles: dedupeBySlug(data?.articles ?? []), reviews: dedupeBySlug(data?.reviews ?? []) };
}

export async function getReview(slug: string) {
  const reviews = await query<Review[]>(
    `*[${publishedReview} && slug.current == $slug][0...1] { ${articleFields}, productName, methodology, pros, cons, verdict, rating, seo, corrections[]{_key,date,note},
      body[]{..., _type == "imageWithAlt" => { ${imageFields} }}
    }`,
    { slug },
  );
  const review = Array.isArray(reviews) ? reviews[0] : null;
  return review?.title && review.slug && review.excerpt && review.publishedAt && review.authorName ? toReview(review) : null;
}

export type SearchArticle = Pick<Article, "title" | "slug" | "excerpt" | "category" | "featured">;

export function searchArticles<T extends Pick<Article, "title" | "excerpt" | "category">>(articles: T[], term: string) {
  const words = term.toLowerCase().split(/\s+/).filter(Boolean);
  const score = (article: T) => words.reduce((total, word) => total
    + (article.title.toLowerCase().includes(word) ? 3 : 0)
    + (article.category.title.toLowerCase().includes(word) ? 2 : 0)
    + (article.excerpt.toLowerCase().includes(word) ? 1 : 0), 0);
  return articles
    .filter((article) => {
      const text = `${article.title} ${article.excerpt} ${article.category.title}`.toLowerCase();
      return words.every((word) => text.includes(word));
    })
    .sort((a, b) => score(b) - score(a));
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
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

export function articleTags(article: Article): Tag[] {
  if (article.tags?.length) return article.tags;
  const text = `${article.title} ${article.excerpt} ${article.category.title}`.toLowerCase();
  const matches = (word: string) => new RegExp(`(^|[^a-z0-9])${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`).test(text);
  const found = tagRules.filter((rule) => rule.words.some(matches)).map((rule) => rule.tag);
  return found;
}

export function readingMinutes(article: Article) {
  if (article.readingTime) return article.readingTime;
  const words = (article.body ?? []).flatMap((block) => block._type === "block" ? block.children : []).map((child) => child.text).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function headingId(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function paginate<T>(items: T[], page: number, perPage = 9) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(1, Number.isSafeInteger(page) ? page : 1), totalPages);
  return { items: items.slice((current - 1) * perPage, current * perPage), current, totalPages };
}
