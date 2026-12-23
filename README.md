# TechNovaDaily

Explore Technology. Discover Tomorrow.

A global English-language technology and AI publication.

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

Schemas and Studio config live in `sanity/` (`article`, `category`, `author`, `tag`, `aiTool`, `review`).

Set `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` in `.env.local` (or export them; `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET` also work as fallbacks), then:

```bash
npm run studio:check
npm run studio:dev
npm run studio:build
```

`npm run studio:deploy` deploys the Studio to Sanity hosting. Run it only when you are ready to publish the Studio; it is not part of the website deployment.

## CI/CD

GitHub Actions runs the `CI / validate` check on pull requests and pushes to
`main`. New commits cancel earlier runs for the same PR. The workflow has
read-only repository access and never publishes the site or Studio.
Keep production deployment separate and require approval before release.

CI reads the public Sanity dataset without a token. To override the defaults
in `.github/workflows/ci.yml`, set both `NEXT_PUBLIC_SANITY_PROJECT_ID` and
`NEXT_PUBLIC_SANITY_DATASET` under **Settings → Secrets and variables →
Actions → Variables**. Studio reads the same values through `sanity/env.ts`.
These values are public, including on fork PRs. Never put credentials in
public variables. Use a public dataset with published Guides and an article
matching “AI” for the browser tests. Sanity outages can affect the build and tests.

To reproduce CI on Node.js 22, export the two variables above and run the
following from the repository root. Actions caches npm downloads using
`package-lock.json`. Playwright starts the production server on port 3100.

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run studio:check
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```
