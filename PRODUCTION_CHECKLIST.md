# Production release gates

NO-GO while release gates are open. Review [QA](QA_REPORT.md), [editorial audit](EDITORIAL_AUDIT.md) and [runbook](DEPLOYMENT.md).

- [x] Compare main and development, isolate changes on a feature branch and open a draft PR.
- [x] Identify historical project pause and confirm automatic Git previews build.
- [x] Confirm fixture installation, lint, typecheck, unit tests, schema check, Studio bundle, Next build and browser run.
- [x] Check all 25 published article routes and confirm the image gap without editing Sanity.
- [ ] Require successful checks on the final reviewed SHA and confirm deployment permissions, main tracking and canonical production origin.
- [ ] Resolve or formally accept development dependency advisories. Avoid a forced Sanity downgrade.
- [ ] Configure preview sender, recipient, Resend and Redis. Authorize one controlled end-to-end message. Verify receipt and suppression, rate limits and provider logs.
- [ ] Validate hosted Kit availability in browsers and authorize a controlled subscription and unsubscribe. Keep the hosted fallback until a secure form integration can be verified.
- [ ] Have editors confirm all 25 reports, rights, credits, alt text, product specifications and source dates. Validate real CDN crops and social images after approval.
- [ ] Approve Studio deployment and publish reviewed directory entries. Confirm dates, pricing, official links, disclosures and SEO.
- [ ] Approve final TN assets or accept the temporary artwork.
- [ ] Decide whether to enable metrics. Verify consent, privacy, dashboard events and any plan restrictions first.
- [ ] Review screenshots, navigation, contrast, assistive technology and browser consoles across launch breakpoints. Measure representative pages with real images. Verify field vitals when available.
- [ ] Obtain explicit release approval. Monitor the authorized production release and retain the last known-good deployment.
