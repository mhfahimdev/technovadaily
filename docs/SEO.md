# Technical SEO

Canonicals on all routes; preview/non-production origins are noindex via
`lib/site.ts`. Sitemap: static pages, all categories, authors (including
review-only), tags, AI tools, articles, reviews; URLs deduplicated;
lastModified from editorial `updatedAt` or `publishedAt`. Sitemap is a
single file: partition with `generateSitemaps` before ~45,000 URLs.
RSS at `/feed.xml` with autodiscovery. Structured data: Organization,
Article + BreadcrumbList, Review (rating only when genuinely set), Person
for authors. No invented ratings/credentials. Search results noindex.
Empty categories noindex. Known open item: paginated listings canonicalize
to page 1 (SEO-03). Google News sitemap: not eligible/verified; do not add
without Search Console evidence.
