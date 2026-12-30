import type { Article, ArticleImage } from "./articles";
import { frame } from "./media";
import { siteLogo, siteName, siteUrl } from "./site";

const covers = new Set([
  "ai-note-taking-tools-compared",
  "anthropic-launches-claude-opus-56-sonnet-56",
  "canva-free-vs-paid",
  "claude-free-plan-review",
  "eu-fines-tiktok-addictive-design",
  "google-gemini-helium",
  "how-to-choose-wireless-earbuds",
  "humanoid-robots-realistic-timeline",
  "iphone-vs-android-2027",
  "kit-free-plan-review",
  "openai-voyager-programme-invite-only",
  "samsung-exynos-2700-official",
  "satellite-internet-normal-phones",
  "windows-vs-mac-beginners",
  "ai-image-generators-compared",
  "future-tech-to-watch-in-2027",
  "how-to-start-a-tech-blog-in-2027",
  "remote-work-gadgets-that-actually-help",
  "smart-home-for-beginners",
  "what-is-a-headless-cms-sanity-explained",
  "chatgpt-vs-gemini-vs-claude",
  "how-to-choose-a-budget-smartphone",
  "10-free-ai-tools-worth-trying-in-2027",
  "what-is-an-ai-agent",
  "welcome-to-technovadaily"
]);

export function coverDetails(image?: ArticleImage, slug?: string, title?: string) {
  const photo = frame(image);
  if (photo) return { src: photo.src, alt: image?.alt?.trim() || (title ? `Illustration for ${title}` : ""), photo: true };
  const cover = slug && covers.has(slug) ? `/covers/${slug}.svg` : undefined;
  return { src: cover ?? "/cover.svg", alt: cover && title ? `Illustration for ${title}` : "", photo: false };
}

export function articleSocialImage(article: Article, kind: "article" | "review" = "article") {
  const image = [article.mainImage, article.thumbnail].find(item => frame(item));
  const photo = frame(image);
  return photo
    ? { url: photo.src, alt: image?.alt?.trim() || `Illustration for ${article.title}` }
    : { url: `/api/social/${kind}/${encodeURIComponent(article.slug)}`, width: 1200, height: 630, alt: article.title };
}

export function authorEntity(name: string, slug: string) {
  return {
    "@type": slug === "technovadaily-editorial-team" ? "Organization" : "Person",
    name, url: `${siteUrl}/author/${slug}`,
  };
}

export function publisherEntity() {
  return { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: siteName, url: siteUrl,
    logo: { "@type": "ImageObject", url: new URL(siteLogo, siteUrl).href } };
}

export function articleSchema(article: Article) {
  const url = `${siteUrl}/article/${article.slug}`;
  const news = ["ai-news", "tech-news"].includes(article.category.slug) && article.slug !== "welcome-to-technovadaily";
  return { "@context": "https://schema.org", "@type": news ? "NewsArticle" : "Article",
    headline: article.title, description: article.excerpt, url, inLanguage: "en",
    image: [new URL(articleSocialImage(article).url, siteUrl).href],
    datePublished: article.publishedAt, dateModified: article.updatedAt ?? article.publishedAt,
    author: authorEntity(article.authorName, article.authorSlug), publisher: publisherEntity(),
    mainEntityOfPage: { "@type": "WebPage", "@id": url }, articleSection: article.category.title };
}

// Page one has a clean URL. Each real page is canonical to itself.
// Alternate sort/filter combinations are not indexable, nor are empty/out-of-range pages.
export function archiveSeo(base: string, rawPage: string | undefined, total: number, sort?: string, perPage = 9) {
  const n = Number(rawPage ?? 1);
  const valid = Number.isSafeInteger(n) && n >= 1 && (rawPage === undefined || /^\d+$/.test(rawPage));
  const page = valid ? n : 1;
  const last = Math.max(1, Math.ceil(total / perPage));
  const params = new URLSearchParams();
  if (sort === "oldest") params.set("sort", "oldest");
  if (page > 1 && page <= last) params.set("page", String(page));
  return { canonical: params.size ? `${base}?${params}` : base,
    noindex: !valid || page > last || total === 0 || sort === "oldest" };
}
