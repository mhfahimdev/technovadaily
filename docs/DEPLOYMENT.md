# Deployment

`development` = working branch (Vercel preview). `main` = production
(Vercel production + Sanity Studio auto-deploy). Never push to `main`
directly; merge only with owner approval after CI green on the exact head.
Node 24, `npm ci`. Required env: see `.env.example` and README. Fixture
builds (`fixture1`/`test` + `tests/sanity-fixture.mjs` preload) must never
be deployed. Rollback: promote previous Vercel production deployment;
Studio redeploys from `main` on schema changes.
