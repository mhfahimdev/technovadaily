# TechNovaDaily verification

**NO-GO for production.** The implementation is on [draft PR 5](https://github.com/mhfahimdev/technovadaily/pull/5) targeting development. No production deployment, Studio deployment, subscriber creation, live message or Sanity mutation was performed.

## Baseline and method

GitHub comparison confirmed development 175440c one commit behind main 72deada with identical file contents. [Main CI](https://github.com/mhfahimdev/technovadaily/actions/runs/51551295167) passed. Vercel activity places the blocked production attempt inside a project pause. See [deployment details](DEPLOYMENT.md).

Cloud shell provisioning failed with a session limit (HTTP 429). Review and commits used GitHub APIs. Tests ran in GitHub Actions on Ubuntu, Node 24, npm lockfile, published-only GROQ fixtures. Git-triggered Vercel previews used project Node 26.x and production Sanity configuration. No complete local checkout or manual desktop visual inspection was available.

## Regression

[Run 51557381425](https://github.com/mhfahimdev/technovadaily/actions/runs/51557381425) on 2ed7296 passed npm ci, lint, typecheck, 19 Vitest tests, Studio schema validation and build, Next production build and 45 browser tests. The first references check caught implicit parameters, lint caught the GA queue issue and a browser test identified duplicate signup sections. These were corrected before this green run. The Sanity Studio appId warning remains.

Chromium, Firefox and WebKit ran with isolated fixtures. Width checks used 320, 360, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 CSS pixels on home, guide article, Guides, contact, tools and search. Assertions check page errors and horizontal overflow. Theme persistence, form constraints, missing pages, metadata, structured data, headings, exclusions for drafts and future articles, directory pagination and filters, hosted newsletter handoff and consent queue were exercised. Visual clipping, overlap, assistive technology and exhaustive console review remain PARTIAL.

## Links and images

[Protected preview](https://technovadaily-iukg2g7j3-mahmudulhasanfahims-projects.vercel.app) at 2ed7296. All 50 sitemap entries returned HTTP 200 via authenticated Vercel reads. Search and robots also returned 200. The deliberate missing path returned 404. No unexpected HTTP status in these checks. HTTP status does not exclude a soft 404. All 25 article responses contained canonical markup, JSON-LD and /cover.svg. IBM opened successfully. An additional check on d2a7988 confirmed a clickable IBM link and both social fallback image tags. The live root had the expected canonical origin. Live robots allowed crawling and the live sitemap was accessible.

- 200 `/`
- 200 `/about`
- 200 `/affiliate-disclosure`
- 200 `/ai-tools`
- 200 `/article/10-free-ai-tools-worth-trying-in-2027`
- 200 `/article/ai-image-generators-compared`
- 200 `/article/ai-note-taking-tools-compared`
- 200 `/article/anthropic-launches-claude-opus-56-sonnet-56`
- 200 `/article/canva-free-vs-paid`
- 200 `/article/chatgpt-vs-gemini-vs-claude`
- 200 `/article/claude-free-plan-review`
- 200 `/article/eu-fines-tiktok-addictive-design`
- 200 `/article/future-tech-to-watch-in-2027`
- 200 `/article/google-gemini-helium`
- 200 `/article/how-to-choose-a-budget-smartphone`
- 200 `/article/how-to-choose-wireless-earbuds`
- 200 `/article/how-to-start-a-tech-blog-in-2027`
- 200 `/article/humanoid-robots-realistic-timeline`
- 200 `/article/iphone-vs-android-2027`
- 200 `/article/kit-free-plan-review`
- 200 `/article/openai-voyager-programme-invite-only`
- 200 `/article/remote-work-gadgets-that-actually-help`
- 200 `/article/samsung-exynos-2700-official`
- 200 `/article/satellite-internet-normal-phones`
- 200 `/article/smart-home-for-beginners`
- 200 `/article/welcome-to-technovadaily`
- 200 `/article/what-is-a-headless-cms-sanity-explained`
- 200 `/article/what-is-an-ai-agent`
- 200 `/article/windows-vs-mac-beginners`
- 200 `/author/technovadaily-editorial-team`
- 200 `/category/ai-news`
- 200 `/category/ai-tools`
- 200 `/category/comparisons`
- 200 `/category/future-tech`
- 200 `/category/gadgets`
- 200 `/category/guides`
- 200 `/category/reviews`
- 200 `/category/tech-news`
- 200 `/contact`
- 200 `/editorial-policy`
- 404 `/missing-page-test`
- 200 `/privacy`
- 200 `/robots.txt`
- 200 `/search?q=AI`
- 200 `/tag/ai-tools`
- 200 `/tag/artificial-intelligence`
- 200 `/tag/comparisons`
- 200 `/tag/future-tech`
- 200 `/tag/gadgets`
- 200 `/tag/guides`
- 200 `/tag/reviews`
- 200 `/tag/tech-news`
- 200 `/terms`

All 25 articles lack original main images and thumbnails. Real CDN loading and art direction remain unverified. See [the article-by-article report](EDITORIAL_AUDIT.md). No real directory tools were published at review time.

## Security and third parties

Runtime npm audit returned zero advisories. The full dependency tree had 16 moderate and 2 high findings, including js-yaml and smol-toml under @vercel/frameworks. npm suggested a breaking change to Sanity 5.14.1. No forced downgrade. Review upstream fixes before release. Only public Sanity configuration keys were visible in Vercel metadata. No credential values were requested or committed.

Contact provider and Redis are mocked. Live delivery is BLOCKED by missing configuration and authorization. Hosted Kit returned HTTP 403 from a CI GET. The mocked popup verifies the destination only. Browser signup and delivery are NOT TESTED. No Kit API credentials were available. Vercel Web Analytics was disabled in observed project metadata. Optional tracking is implemented, dashboard ingestion is NOT TESTED. See [release gates](PRODUCTION_CHECKLIST.md).

[Run 51558258091](https://github.com/mhfahimdev/technovadaily/actions/runs/51558258091) on d2a7988 expanded coverage to 21 unit and 51 browser passes. Tests also intercepted analytics queues, prevented default actions on outbound and sharing links, checked duplicate and abuse rejection, search category filtering and sort navigation.

## Lighthouse

Mobile fixture homepage, Lighthouse 13.0.1 on a GitHub runner. Variability between single measurements is expected. No production field data was collected. INP remains NOT TESTED. TBT cannot establish INP.

| Revision | Performance | Accessibility | Best practices | SEO | LCP (s) | CLS | TBT (ms) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Target | ≥90 | ≥95 | ≥95 | ≥95 | <2.5 | <0.1 | — |
| fc64eb7 | 89 | 100 | 100 | 69 | 2.486 | 0 | 347 |
| d2a7988 | 96 | 100 | 100 | 69 | 2.250 | 0 | 179 |
| f6dbdbf | 99 | 100 | 100 | 69 | 1.659 | 0 | 122 |

[Last application revision](https://github.com/mhfahimdev/technovadaily/actions/runs/51558575024) passed all 21 unit tests, 51 Playwright tests and both builds. Vercel generated 54/54 static pages on its [protected preview](https://technovadaily-84ixxg38i-mahmudulhasanfahims-projects.vercel.app). The fixture SEO target failed because the localhost origin is intentionally non-indexable. Keep the preview safeguard. Production needs its own measurement. Field targets include INP under 200 ms.

## Changes through f6dbdbf

- [0aeb6d1](https://github.com/mhfahimdev/technovadaily/commit/0aeb6d149565166ac5e167275d884206a3a91526) feat: implement secure contact form
- [d780cf9](https://github.com/mhfahimdev/technovadaily/commit/d780cf9ddedf21f7e6c067351a2468e733dc33aa) feat: render cropped Sanity covers, thumbnails and credited inline images
- [d2fb62d](https://github.com/mhfahimdev/technovadaily/commit/d2fb62d6314568021c59874cd9e0391df56adee3) feat: add structured editorial references and safe plain URL links
- [94e9da8](https://github.com/mhfahimdev/technovadaily/commit/94e9da823f04c87fa7a2f6da679baa315eda394b) feat: build filterable AI tools directory and published tool profiles
- [f2a961b](https://github.com/mhfahimdev/technovadaily/commit/f2a961b1ea29c63de31f25956570fc1397443301) fix: narrow Portable Text before linking plain URLs
- [11f81f5](https://github.com/mhfahimdev/technovadaily/commit/11f81f55f1941e108ef54be0ffd4a943f1b6abde) feat: gate privacy-filtered Vercel and GA4 telemetry on consent
- [6bdd5b1](https://github.com/mhfahimdev/technovadaily/commit/6bdd5b16bdfeb406f8cdac422597a8cec5e338bc) test: inspect dependencies and hosted signup without submitting data
- [c18bec4](https://github.com/mhfahimdev/technovadaily/commit/c18bec402456e7fe8ecdf86144c9c217aea6b7df) feat: extend hosted Kit signup to categories with privacy notice
- [0f2d671](https://github.com/mhfahimdev/technovadaily/commit/0f2d6719bcf7d08694b2d122d627238bc691713e) feat: unify temporary TN branding and PNG social metadata
- [cd9eeda](https://github.com/mhfahimdev/technovadaily/commit/cd9eeda08d7e321c1fb6e04fbc17e71e0acf0fe5) fix: initialize standard GA queue and isolate mocked popup requests
- [2ed7296](https://github.com/mhfahimdev/technovadaily/commit/2ed7296a2060b1aede429428fc7e162307af4063) test: exercise three browser engines, ten widths, sitemap and tool filters
- [fc64eb7](https://github.com/mhfahimdev/technovadaily/commit/fc64eb78ab264fc2ee3ebc56072c3da37df3381f) test: measure fixture homepage in Lighthouse and include article schema image
- [d2a7988](https://github.com/mhfahimdev/technovadaily/commit/d2a79886b1e0094b552521d43a103cd2e70cc8a7) test: verify abuse controls, sharing, sorting and consented interactions
- [f6dbdbf](https://github.com/mhfahimdev/technovadaily/commit/f6dbdbf3972df5a48e12972e52d039ad24557e08) perf: prioritize lead imagery and defer speculative article requests

[Full file inventory and review diff](https://github.com/mhfahimdev/technovadaily/pull/5/files)
