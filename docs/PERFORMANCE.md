# Performance

Homepage now runs one bounded GROQ query (featured 1, latest 6, 3 per
category, editor picks 3, reviews/comparisons 3) instead of fetching every
article. Category pages fetch one page (9) plus a count. Search/tag fetch
at most 200 latest articles; API search 100; RSS 50; sitemap uses a
lightweight slug/date projection. Sanity CDN responses revalidate every
300s; search API/RSS send `s-maxage=300, stale-while-revalidate=600`.

Targets (Lighthouse ≥90/95/95/95, LCP ≤2.5s, CLS ≤0.1, INP ≤200ms,
TTFB ≤800ms) are UNVERIFIED here: no Lighthouse run in this environment and
no field data. CI measures the fixture homepage on pull requests; treat
that as lab data only. Webhook-based revalidation is not implemented:
300s ISR is the current trade-off; adding it needs a Sanity webhook secret
(owner approval) and a signed `/api/revalidate` route.
