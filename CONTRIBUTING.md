# Contributing to TechNovaDaily

## Branch workflow

- `development` is the working branch. All new code and implementation work happens continuously on `development`.
- `main` is the production branch. Do not commit or push directly to `main`.
- Merge `development` into `main` only when the project is ready for production.

## Before merging to main

Run all checks and make sure they pass:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Run the end-to-end tests as well when a browser is available:

```bash
npm run test:e2e
```

## Merge steps

1. Finish the work on `development` and push it.
2. Run the checks above; fix any failures on `development`.
3. When ready for production, open a pull request from `development` to `main`.
4. Review the changes, confirm tests pass, then merge.
5. Deploy only from `main`, then verify the live site.

Keep code clean and human-readable, with no unnecessary comments. Never commit secrets or real environment values.
