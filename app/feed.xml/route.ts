import { getArticles } from "@/lib/articles";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

export const revalidate = 300;
const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const articles = await getArticles(50);
  const items = articles.map((a) => `    <item>
      <title>${esc(a.title)}</title>
      <link>${siteUrl}/article/${a.slug}</link>
      <guid isPermaLink="true">${siteUrl}/article/${a.slug}</guid>
      <description>${esc(a.excerpt)}</description>
      <pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>
      <category>${esc(a.category.title)}</category>
    </item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>${esc(siteName)}</title>
  <link>${siteUrl}</link>
  <description>${esc(siteDescription)}</description>
  <language>en</language>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } });
}
