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

Schemas and Studio config live in `sanity/` (`article`, `category`, `author`, `tag`, `aiTool`, `review`).

Set `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` in `.env.local` (or export them; `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET` also work as fallbacks), then:

```bash
npm run studio:check
npm run studio:dev
npm run studio:build
```

`npm run studio:deploy` deploys the Studio to Sanity hosting. Run it only when you are ready to publish the Studio; it is not part of the website deployment.
