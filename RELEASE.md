# TechNovaDaily release checklist

## Preview the branch

1. Use the Next.js preset on Vercel with the repository root, Node 24, `npm ci` and `npm run build`. Select `main` as the production branch. Create a preview for `feature/sanity-content-discovery`. Review the preview before approving a merge.
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID=ig5u74lb` and `NEXT_PUBLIC_SANITY_DATASET=production` in Preview and Production. Public reads require no token. Leave `NEXT_PUBLIC_SITE_URL` unset in previews to use Vercel’s deployment hostname. Preview indexing is disabled.
3. Set `NEXT_PUBLIC_SITE_URL` to the verified HTTPS origin in Production or use Vercel’s assigned production hostname. Enable the Vercel system environment variables. Without a configured host the local default is localhost and indexing is disabled. Verify canonical URLs, social images, robots.txt and sitemap.xml after redeploying.
4. Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, then `npm run test:e2e`. Playwright requires Chromium. Set `PLAYWRIGHT_CHROMIUM_PATH` for an existing binary or run `npx playwright install chromium`. Run `npm run studio:check` and `npm run studio:build` for CMS changes. A Studio build does not publish a Studio.
5. On the hosted preview check mobile navigation, consent, search, opening an article, a tag, an author, tool filtering and missing pages. Confirm no draft content is publicly visible. Test signup and unsubscribe with an authorized test mailbox. Browser tests intercept requests and never subscribe a reader.

## Editing and sources

- In Sanity Studio use the article **Reading preview** tab to check draft text and illustrations before publishing. Set status to Published and publish the document for website visibility. Allow five minutes for content revalidation. Verify unique slugs across reviews and articles. Use methodology, pros, cons and verdict fields for reviews. No ratings are generated.
- Uploaded images, source links and tags take priority over the bundled covers, references and inferred tags. The reading preview shows content in Studio and does not simulate the entire Next.js page. For new categories add navigation and archive entries in lib/articles.ts before linking articles to them.
- The directory uses the twelve bundled listings only until an AI tool is published. Prepare the full set in Studio before switching. The current directory is a fallback, not an automatic CMS import.
- Studio deployment is separate. Confirm the project, Studio host and workspace access before running `npm run studio:deploy`. Set an app ID in sanity.cli.ts for a pinned update channel when available.

## Owner configuration

| Setting | Purpose |
| --- | --- |
| CONTACT_EMAIL | Public editorial mailbox. Without this the corrections link opens a public GitHub issue. |
| SOCIAL_URLS | Comma-separated HTTPS profile links, omitted if blank. |
| GOOGLE_SITE_VERIFICATION | Google Search Console URL-prefix property token. Use DNS verification for a domain property. |
| GA4_MEASUREMENT_ID | GA4 web stream ID. Opt-in analytics appears only on an indexable deployment. |
| GA4_PROPERTY_ID | Numeric Google Analytics property ID for the seven-day article report. |
| GA4_SERVICE_ACCOUNT_JSON | Private server-side secret for a service account with Viewer access on that property. Enable the Google Analytics Data API. Never add the key to Git or a public variable. |

Use a web stream for this publication. Disable automatic browser-history page changes and automatic form interactions in enhanced measurement to avoid duplicate views and collecting form data. With consent, the site records route changes without query strings and sends LCP and INP in milliseconds and CLS multiplied by 1,000. Check DebugView or Realtime and the Analytics report before treating any ranking as live. Trending uses only measured views for published article paths on the canonical host. Missing data or a reporting failure hides the section. No synthetic popularity data is seeded.

## Editorial sign-off

Primary pages were checked for Claude Opus/Sonnet 5.6, Gemini Helium, Voyager, the European Commission TikTok decision, Samsung Exynos 2700 specifications and Kit’s free subscriber allowance. The remaining links include product and background reading. Review specific numerical limits, pricing, dated forecasts, product comparisons and quotations before launch. Canva returned an unsupported-client page during automated verification. Samsung’s specification page confirms 2 nm but does not establish the reported production date. Source that claim or revise the headline and copy in Studio. Recheck local privacy obligations and ownership of the brand, mailbox and domain. Confirm legal copy with the site owner before collecting subscriber or analytics data.

## Production and rollback

Only after approval, merge the reviewed PR, confirm the production deployment and connect the verified domain in Vercel. Check TLS, redirects, a representative social preview and the final sitemap hostname. Verify ownership and submit /sitemap.xml in Search Console. Measure field data over time. Aim for 75th-percentile LCP at most 2.5 seconds, INP at most 200 ms and CLS at most 0.1. A local lab run cannot establish field performance.

If smoke tests fail, use Vercel Deployments to roll back to the previous known-good production deployment. Review environment changes, then prepare a revert PR. CMS changes are separate. Restore affected documents from Sanity history and verify after revalidation. A code rollback does not restore CMS data or undo newsletter subscriptions.
