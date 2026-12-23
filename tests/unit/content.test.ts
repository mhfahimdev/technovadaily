import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi, afterEach } from "vitest";
import RichText from "@/components/RichText";
import { filterTools } from "@/lib/articles";
import { imageUrl, safeLink } from "@/lib/media";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("matches tasks across fields and respects pricing", () => {
  const tools = [
    {
      title: "Write",
      slug: "write",
      excerpt: "AI",
      useCases: ["meeting notes"],
      pricing: "free",
    },
  ];
  expect(filterTools(tools, "AI Notes", "free")).toEqual(tools);
  expect(filterTools(tools, "notes", "paid")).toEqual([]);
});

it("allows email only in editorial links and rejects unsafe URLs", () => {
  expect(safeLink("javascript:alert(1)", true)).toBeUndefined();
  expect(safeLink("mailto:test@example.org")).toBeUndefined();
  expect(safeLink("mailto:test@example.org", true)).toBe(
    "mailto:test@example.org",
  );
  expect(safeLink("https://example.org")).toBe("https://example.org");
});

it("builds cropped Sanity URLs and skips broken images", () => {
  vi.stubEnv("NEXT_PUBLIC_SANITY_PROJECT_ID", "fixture");
  vi.stubEnv("NEXT_PUBLIC_SANITY_DATASET", "production");
  const asset = {
    _type: "reference" as const,
    _ref: "image-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa-1600x900-jpg",
  };
  const url = imageUrl({ asset }, 1200, 630);
  expect(url).toContain("https://cdn.sanity.io/images/fixture/production/");
  expect(url).toContain("h=630");
  expect(imageUrl({ asset: { ...asset, _ref: "invalid" } })).toBeUndefined();
  expect(imageUrl()).toBeUndefined();
});

it("renders Portable Text marks and lists", () => {
  const body = [
    {
      _key: "a",
      _type: "block",
      listItem: "bullet",
      level: 1,
      style: "normal",
      children: [
        { _type: "span", _key: "s", text: "First", marks: ["strong"] },
      ],
    },
  ];
  const html = renderToStaticMarkup(createElement(RichText, { body }));
  expect(html).toContain("<ul");
  expect(html).toContain("<strong>First</strong>");
});

it("renders published tools with a logo and safe website link", async () => {
  const { default: Directory } = await import("@/app/ai-tools/page");
  vi.stubEnv("NEXT_PUBLIC_SANITY_PROJECT_ID", "fixture");
  vi.stubEnv("NEXT_PUBLIC_SANITY_DATASET", "production");
  vi.stubGlobal("fetch", async () =>
    Response.json({
      result: [
        {
          title: "Sketch",
          slug: "sketch",
          pricing: "free",
          excerpt: "Illustration",
          website: "https://example.org",
          logo: {
            alt: "Sketch logo",
            asset: {
              _type: "reference",
              _ref: "image-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa-100x100-png",
            },
          },
        },
      ],
    }),
  );
  const html = renderToStaticMarkup(
    await Directory({ searchParams: Promise.resolve({ pricing: "free" }) }),
  );
  expect(html).toContain('alt="Sketch logo"');
  expect(html).toContain('href="https://example.org"');
});

it("uses editorial metadata and falls back to the article excerpt", async () => {
  const { generateMetadata } = await import("@/app/article/[slug]/page");
  vi.stubEnv("NEXT_PUBLIC_SANITY_PROJECT_ID", "fixture");
  vi.stubEnv("NEXT_PUBLIC_SANITY_DATASET", "production");
  vi.stubGlobal("fetch", async () =>
    Response.json({
      result: [
        {
          title: "Article",
          slug: "article",
          excerpt: "Summary",
          seo: { title: "Search title", description: " " },
        },
      ],
    }),
  );
  const metadata = await generateMetadata({
    params: Promise.resolve({ slug: "article" }),
  });
  expect(metadata).toMatchObject({
    title: "Search title",
    description: "Summary",
    openGraph: { title: "Search title" },
    alternates: { canonical: "/article/article" },
  });
});
