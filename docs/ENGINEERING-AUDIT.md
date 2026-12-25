# Engineering audit — 25 December 2026

Baseline (development `3b941a6`, main `a4fe2a2`): Node 24.22.1, lint pass,
typecheck pass, unit tests 21/21 pass. Studio check needs
`SANITY_STUDIO_PROJECT_ID`/`SANITY_STUDIO_DATASET` (fixture values pass).
Fixture build passes. Local e2e initially failed to launch (Playwright
browsers not installed locally); CI installs Chromium/Firefox/WebKit.
`npm audit` registry endpoint returned 403 in this environment: advisories
UNVERIFIED locally; CI gates `npm audit --omit=dev --audit-level=high`.

## Findings register

| ID | Severity | Issue | Root cause | Fix | Status |
|---|---|---|---|---|---|
| AUD-01 | High | Unbounded article/review GROQ on homepage, author, tag, search, sitemap, static params | `getArticles()` fetched whole collection | Bounded slices, homepage single section query, slug-only static params, category page query with count, sitemap lightweight projection | Fixed |
| AUD-02 | High | Review-only author 404; author page showed no reviews | Author derived from articles only | `getAuthor()` resolves author document independently, lists articles + reviews, Person JSON-LD | Fixed |
| AUD-03 | Medium | Sitemap missed review-only authors; possible duplicate URLs; empty categories inconsistent | Authors from articles only | Authors from articles+reviews, URL dedupe, all categories, empty category `noindex` | Fixed |
| SEC-01 | Medium | CSP report-only, no report endpoint, allowlist missed Vercel Speed Insights / regional GA | Report-only rollout never completed | Allowlist reconciled, `object-src 'none'`, Permissions-Policy extended. Enforcement still pending owner decision (nonce vs unsafe-inline) | Partial |
| SEC-02 | Medium | Contact IP fallback shared "local" bucket in production | Missing trusted IP header | Fail closed in production without `x-vercel-forwarded-for`; control-char validation; stricter email | Fixed |
| SEC-03 | Medium | No CAPTCHA on contact form | Honeypot + rate limits only | Needs owner-approved Turnstile/hCaptcha keys | Blocked (owner) |
| SEO-01 | Medium | No RSS feed | Missing route | `/feed.xml` (latest 50) + autodiscovery | Fixed |
| SEO-02 | Low | Reviews/AI tools lacked OG/Twitter/JSON-LD; static pages shared description | Metadata gaps | Review JSON-LD (rating only if present), tool OG, unique descriptions, author Person | Fixed |
| SEO-03 | Low | Paginated listings canonicalize to page 1 | Metadata ignores searchParams | Documented; self-canonical per page needs metadata searchParams change, deferred to avoid duplicate-signal churn without Search Console data | Open |
| A11Y-01 | Medium | Category pill / pagination targets <24px | Small text links | min-height 24px/44px padding | Fixed |
| A11Y-02 | Low | Skip-link target not focusable; dates not `<time>` | Missing attributes | `tabIndex={-1}`, `<time dateTime>` in cards | Fixed |
| PERF-01 | Medium | Homepage fetched all articles | See AUD-01 | One bounded GROQ object query | Fixed |
| OPS-01 | Low | No health endpoint | — | `/api/health` | Fixed |
| OPS-02 | Medium | No error tracking/uptime/backup verification | No service configured | Guidance in MONITORING/BACKUP-RESTORE; paid services need approval | Blocked (owner) |
| CI-01 | Low | Lighthouse only on PRs, no budgets/artifacts | Workflow design | Workflow files cannot be pushed with current token (no workflow scope); proposed changes in PRODUCTION-READINESS.md | Blocked (token) |

Verification: lint, typecheck, unit tests (22), fixture build, studio check
with fixture env. Lighthouse/field metrics, Search Console, Resend/Upstash/
Kit live delivery: UNVERIFIED (no secrets/real sends by design).
