import { describe, expect, it } from "vitest";
import {
  articleTags,
  clampLimit,
  dedupeBySlug,
  categories,
  formatDate,
  headingId,
  paginate,
  readingMinutes,
  searchArticles,
  type Article,
} from "@/lib/articles";

const article = (overrides: Partial<Article> = {}): Article => ({
  title: "What Is an AI Agent? A Beginner's Guide",
  slug: "what-is-an-ai-agent",
  excerpt: "AI agents explained simply.",
  publishedAt: "2026-12-22T17:51:00Z",
  category: { title: "Guides", slug: "guides" },
  authorName: "TechNovaDaily Editorial Team",
  authorSlug: "technovadaily-editorial-team",
  body: [{ _type: "block", _key: "b1", children: [{ _type: "span", _key: "s1", text: "word ".repeat(401) }] }],
  ...overrides,
});

describe("categories", () => {
  it("has eight unique categories", () => {
    expect(categories).toHaveLength(8);
    expect(new Set(categories.map((item) => item.slug)).size).toBe(8);
  });
});

describe("searchArticles", () => {
  it("matches every word across title, excerpt and category", () => {
    expect(searchArticles([article()], "ai guides")).toHaveLength(1);
    expect(searchArticles([article()], "ai missing")).toHaveLength(0);
  });

  it("returns all articles for an empty term", () => {
    expect(searchArticles([article()], "  ")).toHaveLength(1);
  });
});

describe("article helpers", () => {
  it("formats dates in British English", () => {
    expect(formatDate("2026-12-23T00:00:00Z")).toMatch(/23 December 2026/);
  });

  it("derives tags without duplicating the category", () => {
    expect(articleTags(article()).map((tag) => tag.slug)).toContain("artificial-intelligence");
    const plain = article({ title: "Plain title", excerpt: "Plain excerpt", category: { title: "Reviews", slug: "reviews" } });
    expect(articleTags(plain)).toEqual([]);
  });

  it("calculates reading time with a one-minute minimum", () => {
    expect(readingMinutes(article())).toBe(3);
    expect(readingMinutes(article({ body: [] }))).toBe(1);
  });

  it("creates clean heading ids", () => {
    expect(headingId("AI Tools: What's New?")).toBe("ai-tools-what-s-new");
  });
});

describe("paginate", () => {
  it("slices pages and clamps out-of-range pages", () => {
    const items = Array.from({ length: 20 }, (_, index) => index + 1);
    expect(paginate(items, 2).items).toEqual([10, 11, 12, 13, 14, 15, 16, 17, 18]);
    expect(paginate(items, 99)).toMatchObject({ current: 3, totalPages: 3, items: [19, 20] });
    expect(paginate([], 0)).toEqual({ items: [], current: 1, totalPages: 1 });
  });
});

describe("editorial overrides", () => {
  it("prefers CMS tags and reading time", () => {
    const tags = [{ title: "Research", slug: "research" }];
    const edited = article({ tags, readingTime: 8 });
    expect(articleTags(edited)).toEqual(tags);
    expect(readingMinutes(edited)).toBe(8);
  });

  it.each([NaN, Infinity, 1.5])("defaults invalid page %s to the first", page => {
    expect(paginate([1, 2], page, 1)).toMatchObject({ current: 1, items: [1] });
  });
});

describe("query bounds", () => {
  it("clamps limits and dedupes by slug", () => {
    expect(clampLimit(0)).toBe(1);
    expect(clampLimit(9999)).toBe(200);
    expect(clampLimit(NaN)).toBe(200);
    expect(dedupeBySlug([{ slug: "a" }, { slug: "a" }, { slug: "b" }])).toHaveLength(2);
  });
});
