import { createElement as h } from "react";
import { ImageResponse } from "next/og";
import { getArticle, getReview } from "@/lib/articles";

export async function GET(_request: Request, { params }: { params: Promise<{ kind: string; slug: string }> }) {
  const { kind, slug } = await params;
  if (kind !== "article" && kind !== "review") return new Response("Not found", { status: 404 });
  const article = kind === "article" ? await getArticle(slug) : await getReview(slug);
  if (!article) return new Response("Not found", { status: 404 });
  const title = article.title.length > 150 ? article.title.slice(0, 147) + "…" : article.title;
  return new ImageResponse(
    h("div", { style: { display: "flex", flexDirection: "column", justifyContent: "center", padding: 76, width: "100%", height: "100%", background: "#0c1934", color: "white" } },
      h("div", { style: { display: "flex", fontSize: 36, fontWeight: 700, color: "#93c5fd" } }, "TechNovaDaily"),
      h("div", { style: { display: "flex", fontSize: 27, marginTop: 42, color: "#93c5fd" } }, article.category.title),
      h("div", { style: { display: "flex", fontSize: title.length > 90 ? 48 : 64, fontWeight: 700, marginTop: 22, lineHeight: 1.15 } }, title)
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=300, s-maxage=300" } }
  );
}
