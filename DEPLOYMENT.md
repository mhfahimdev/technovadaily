# Deployment runbook

## Incident and recovery

Vercel activity for TechNovaDaily on 24 December 2026 UTC records a project pause at 06:22:25, Git production deployment of main 72deada at 09:02:41, and project resume at 09:06:34. The [deployment](https://vercel.com/mahmudulhasanfahims-projects/technovadaily/67LX7f89ehnG1Ag36qpp6w7amUJs) was BLOCKED immediately with no build events. The pause is the supported cause. There was no compiler log or author rejection. GitHub compared development 175440c to main with zero changed files. The previous READY production build used 175440c. Resuming did not turn the blocked record into a success.

1. In Vercel select TechNovaDaily, check Activity and confirm the project remains resumed. In Settings → Git verify mhfahimdev/technovadaily. Under Environments → Production verify main. Confirm the GitHub app has access to this repository and the committing GitHub identity belongs to the authorized Vercel account. Check the actual error banner before changing permissions.
2. Use the Next.js preset at the repository root, npm lockfile, standard build and output, and check for an ignored build step. CI and package engines require Node 24.x. Keep the Vercel project setting aligned; confirm the actual build runtime in logs. Keep SSO and deployment protections enabled. Do not redeploy the historical commit without release authorization.
3. In Settings → Environment Variables select the intended scope separately for Preview and Production. Save secrets as sensitive, restrict access and rebuild a preview. Review Deployments → Build Logs. Keep the fixture preload out of Vercel.
4. Run the checklist. Merge the feature PR to development only after review. Obtain separate explicit production authorization before any main merge, production redeploy, promotion or rollback. After approval, inspect the new deployment SHA, production domain, robots, sitemap and error rates. For an authorized rollback use Deployments → previous known-good production deployment → Instant Rollback and verify aliases again.

## Configuration

| Variable | Scope and purpose |
|---|---|
| NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET | Public production content identifiers. Required for web builds. Only these two keys were visible in project environment metadata during review. |
| NEXT_PUBLIC_SITE_URL | Set the canonical HTTPS origin in production. Preview uses VERCEL_URL. Production also supports VERCEL_PROJECT_PRODUCTION_URL. VERCEL_ENV is provided by Vercel. |
| SANITY_STUDIO_PROJECT_ID, SANITY_STUDIO_DATASET | Studio configuration. Verify dataset before opening Studio. Use authenticated CLI access for deployment. |
| RESEND_API_KEY | Server only, sending permission for a verified domain. |
| CONTACT_FROM, CONTACT_TO | Server only, verified sender and approved editorial inbox respectively. |
| UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN | Server only, HTTPS Redis REST endpoint and write token. Isolate preview storage. |
| NEXT_PUBLIC_VERCEL_METRICS | Optional. Set to 1 only after enabling Web Analytics and Speed Insights on the project and confirming plan limits. |
| NEXT_PUBLIC_GA_ID | Optional GA4 web stream measurement ID. Leave blank to disable. |

The unprefixed private provider variables are for Vercel Production only. Preview and Development use explicitly scoped, opt-in variables from `.env.example`; see [Phase 4.1](docs/phase-4-1-production-config.md). Do not put secrets in GitHub issues, browser variables or build logs. Do not buy services automatically. Use separate preview credentials and a controlled inbox. In Resend verify DNS for the sender domain, create a sending key and check the dashboard for delivery, bounce and suppression results. The form uses plain text, a fixed recipient and Reply-To. It reports provider acceptance only. Missing configuration or an unavailable limiter prevents sending. The official Upstash Redis and rate-limit SDKs use sliding windows, environment-specific prefixes and SET NX EX for contact duplicate locks. Redis timeouts fail closed. Verify the trusted Vercel IP header in the target environment. Without it all requests share one bucket. Five attempts per ten minutes, sixty-second duplicate lock and provider idempotency apply. Check data handling and retention with the providers.

## Measurement and newsletter

In GA4 Admin → Data streams → Web disable automatic enhanced measurement, including history page changes, site search, forms and outbound clicks. The app sends manual page views. Disable ad personalization and review local privacy obligations before enabling. Consent is off initially. Test decline, allow, DNT and withdrawal. Check browser network payloads for paths without query text and one pageview per navigation. Verify article_view, category_visit, search_used, tool_click, newsletter_click, contact_complete, share_click and outbound_click in the selected provider. Check account support for custom events before relying on them. Confirm real traffic in dashboards and review field vitals after sufficient traffic.

Production direct Kit signup uses its configured API key and form, with a hosted fallback. Preview and development direct signup require separate scoped credentials and explicit opt-in (see [Phase 4.1](docs/phase-4-1-production-config.md)). The hosted form is https://technovadaily.kit.com/signup. In Kit open Grow → Landing Pages & Forms, verify the published URL, consent notice, double opt-in, confirmation email and unsubscribe settings. Check from a normal browser in target regions. Only after explicit authorization, use a controlled address, confirm receipt, verify one subscriber on a repeat attempt, then unsubscribe. Verify malformed addresses and provider errors. Do not submit user data during CI.

## Content and identity

Use the Studio schema from this branch in an isolated review first. Run npm run studio:check and npm run studio:build. Publish schema/Studio changes only with approval. Use published status and a past publication time for approved tools, with a unique slug, verified website, category, plan, supported platforms and disclosure. The article category /category/ai-tools remains separate. Confirm references and image rights against EDITORIAL_AUDIT.md. Verify image source links, credit, alt text and crop on mobile and desktop. Allow five minutes for CMS revalidation.

Temporary original TN artwork replaces the previous T mark. Replace public/favicon.svg, public/logo.svg and public/cover.svg with approved originals. Update Header and Footer wordmarks, app/apple-icon.tsx and app/opengraph-image.tsx together. The old static og-image.svg is not the active default. Inspect social metadata and caches after approval.
