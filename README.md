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
