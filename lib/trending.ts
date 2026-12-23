import type { Article } from "./articles";
import { siteUrl, indexable } from "./site";

type Row = { dimensionValues?: { value?: string }[]; metricValues?: { value?: string }[] };

export function rankedArticles(articles: Article[], rows: Row[]) {
  const published = new Map(articles.map((a) => ["/article/" + a.slug, a]));
  const totals = new Map<Article, number>();
  for (const row of rows) {
    const path = row.dimensionValues?.[0]?.value?.replace(/\/$/, "");
    const views = Number(row.metricValues?.[0]?.value);
    const article = path && published.get(path);
    if (article && Number.isSafeInteger(views) && views > 0) {
      totals.set(article, (totals.get(article) ?? 0) + views);
    }
  }
  return [...totals]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([article]) => article);
}

export async function trendingArticles(articles: Article[]) {
  const property = process.env.GA4_PROPERTY_ID;
  const credentials = process.env.GA4_SERVICE_ACCOUNT_JSON;
  if (!indexable || !property || !/^\d+$/.test(property) || !credentials) return [];
  try {
    const { JWT } = await import("google-auth-library");
    const { client_email, private_key } = JSON.parse(credentials);
    if (!client_email || !private_key) return [];
    const client = new JWT({
      email: client_email,
      key: private_key,
      scopes: ["https://www.googleapis.com/auth/analytics.readonly"],
    });
    const { data } = await client.request<{ rows?: Row[] }>({
      url: "https://analyticsdata.googleapis.com/v1beta/properties/" + property + ":runReport",
      method: "POST",
      timeout: 5000,
      retry: false,
      data: {
        dateRanges: [{ startDate: "6daysAgo", endDate: "today" }],
        dimensions: [{ name: "pagePath" }],
        metrics: [{ name: "screenPageViews" }],
        dimensionFilter: {
          andGroup: {
            expressions: [
              {
                filter: {
                  fieldName: "hostName",
                  stringFilter: { matchType: "EXACT", value: new URL(siteUrl).hostname },
                },
              },
              {
                filter: {
                  fieldName: "pagePath",
                  stringFilter: { matchType: "BEGINS_WITH", value: "/article/" },
                },
              },
            ],
          },
        },
        orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
        limit: 100,
      },
    });
    return rankedArticles(articles, data.rows ?? []);
  } catch {
    console.warn("GA4 report unavailable. Trending stories omitted.");
    return [];
  }
}
