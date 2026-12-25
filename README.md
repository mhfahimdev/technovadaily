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

Set the same variables in the hosting provider before building. No secret token is needed for the public read-only dataset.

## Sanity Studio

Run both apps from the TechNovaDaily repository with Node.js 22. A single
`npm ci` installs dependencies for the website and Studio. No second Studio
scaffold or global Sanity CLI is needed.

For a fresh checkout, copy `.env.example` to `.env.local`. If you already have
a local file, update its Sanity settings without replacing other values.
The example connects both apps to project `ig5u74lb`, dataset `production`.
These identifiers are public. Never put tokens in `SANITY_STUDIO_*` or
`NEXT_PUBLIC_*` variables. Set both project and dataset pairs together
when switching to a test dataset.

- Run `npm run studio:dev` and open http://localhost:3333. Sign in with a
  Sanity account that has access to the project. Local Studio edits affect
  the selected dataset, including production.
- Run `npm run dev` in another terminal for the website at http://localhost:3000.
- Run `npm run studio:check` to validate schemas and `npm run studio:build`
  to build Studio locally in `sanity/dist`. Neither command publishes changes.

`sanity.config.ts` and `sanity.cli.ts` share the settings in `sanity/env.ts`.
The Structure tool groups Articles, Categories, Authors, Tags, AI Tools and
Reviews. Edit models in `sanity/schemaTypes/` and navigation in
`sanity/structure/`. An author document controls public attribution.
Grant editor access separately through Sanity project membership.

`npm run studio:deploy` deploys the Studio to Sanity hosting. Run it only when you are ready to publish the Studio; it is not part of the website deployment.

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
