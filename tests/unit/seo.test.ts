import { describe, expect, it } from "vitest";
import { archiveSeo, articleSchema, articleSocialImage, authorEntity, coverDetails } from "@/lib/seo";
import type { Article, ArticleImage } from "@/lib/articles";

const article: Article = { title: "AI image generators", slug: "ai-image-generators-compared", excerpt: "Comparison",
  publishedAt: "2026-12-23T00:00:00Z", category: { slug: "ai-news", title: "AI News" },
  authorName: "TechNovaDaily Editorial Team", authorSlug: "technovadaily-editorial-team" };
const photo: ArticleImage = { _type: "imageWithAlt", url: "https://cdn.sanity.io/images/test/a.jpg", alt: "A real photo", width: 1600, height: 900 };

describe("SEO", () => {
  it("selects CMS images before existing covers and uses an honest generic fallback", () => {
    expect(coverDetails(photo, article.slug, article.title)).toMatchObject({ photo: true, alt: photo.alt });
    expect(coverDetails(undefined, article.slug, article.title)).toMatchObject({ src: "/covers/ai-image-generators-compared.svg", alt: "Illustration for AI image generators" });
    expect(coverDetails(undefined, "unknown", article.title)).toMatchObject({ src: "/cover.svg", alt: "" });
    expect(articleSocialImage(article).url).toBe("/api/social/article/ai-image-generators-compared");
    expect(articleSocialImage({ ...article, mainImage: photo }).url).toContain("cdn.sanity.io");
  });
  it("distinguishes news, editorial teams and individuals", () => {
    expect(articleSchema(article)).toMatchObject({ "@type": "NewsArticle", author: { "@type": "Organization" }, publisher: { "@type": "Organization" } });
    expect(articleSchema({ ...article, slug: "welcome-to-technovadaily" })["@type"]).toBe("Article");
    expect(articleSchema({ ...article, category: { slug: "guides", title: "Guides" } })["@type"]).toBe("Article");
    expect(authorEntity("Ada Editor", "ada")["@type"]).toBe("Person");
  });
  it("keeps valid pages self-canonical and excludes sort variants and invalid pages", () => {
    expect(archiveSeo("/category/guides", "1", 25)).toEqual({ canonical: "/category/guides", noindex: false });
    expect(archiveSeo("/category/guides", "2", 25)).toEqual({ canonical: "/category/guides?page=2", noindex: false });
    expect(archiveSeo("/tag/ai", "2", 25, "oldest")).toMatchObject({ noindex: true });
    for (const invalid of ["0", "-1", "bad", "1.5", "99"]) expect(archiveSeo("/tag/ai", invalid, 25).noindex).toBe(true);
    expect(archiveSeo("/tag/empty", undefined, 0).noindex).toBe(true);
  });
});
