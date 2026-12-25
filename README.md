# TechNovaDaily

Explore Technology. Discover Tomorrow.

A global English-language technology and AI publication.

## Branch workflow

All code and implementation work happens continuously on the `development` branch. `main` is the production branch: merge `development` into `main` only when the project is ready for production, after lint, typecheck, tests and build pass. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Environment variables

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL` — public site origin, without a path
- `NEXT_PUBLIC_SANITY_PROJECT_ID` — Sanity project ID
- `NEXT_PUBLIC_SANITY_DATASET` — Sanity dataset name
- Server-only contact/analytics variables are listed in `.env.example` (`CONTACT_FROM`, `CONTACT_TO`, `RESEND_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_VERCEL_METRICS`). Never commit real values.

Set the same variables in the hosting provider before building. No secret token is needed for the public read-only dataset.

## Sanity Studio

Schemas and Studio config live in `sanity/` (`article`, `category`, `author`, `tag`, `aiTool`, `review`).

Set `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` in `.env.local` (or export them; `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET` also work as fallbacks), then:

```bash
npm run studio:check
npm run studio:dev
npm run studio:build
```

`npm run studio:deploy` deploys the Studio manually. Note: merging Sanity schema/config changes to `main` also auto-deploys Studio via GitHub Actions (`.github/workflows/sanity-studio.yml`, needs the `SANITY_AUTH_TOKEN` repository secret).

## Verification and deployment

Use Node.js 24 and `npm ci`. Run `npm run lint`, `npm run typecheck`, and `npm test`.
The GitHub Actions workflow also validates and builds Studio, builds the site, and runs
Playwright against local Sanity documents. To reproduce the web checks in Bash:

```bash
npx playwright install chromium
(
  export NEXT_PUBLIC_SANITY_PROJECT_ID=fixture1 NEXT_PUBLIC_SANITY_DATASET=test
  export NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3100
  export NODE_OPTIONS="--import=$PWD/tests/sanity-fixture.mjs"
  npm run build && npm run test:e2e
)
```

The test preload evaluates the website's GROQ locally with groq-js. It cannot verify
Sanity access, CDN responses, or the contents of a deployed dataset. Never deploy
the fixture build. Use a clean checkout and real environment values in Vercel.
Check the canonical origin, sitemap, article images, author and tag links on a
preview before approving production. Allow for the five-minute revalidation
interval when verifying newly published articles.

The site lists article documents with published status, a publication date at or
before the current time, and resolvable author and category slugs. Existing content
without a publication date needs an editorial date before it can appear.

## Production review

Use Node 24 and npm ci for CI parity. See [deployment and environment setup](DEPLOYMENT.md), [release gates](PRODUCTION_CHECKLIST.md), [article review](EDITORIAL_AUDIT.md) and [QA results](QA_REPORT.md). Contact uses Resend and a shared Upstash Redis limiter. Analytics is optional and consent gated. Kit remains hosted. /ai-tools lists published tool documents separately from /category/ai-tools.

Install Chromium, Firefox and WebKit with `npx playwright install --with-deps chromium firefox webkit`. Use the environment and NODE_OPTIONS preload from .github/workflows/ci.yml only for fixture build and browser tests. Never run the fixture against the deployed site. PR CI also measures the local fixture homepage with Lighthouse.
