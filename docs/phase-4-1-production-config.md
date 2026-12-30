# Phase 4.1 production configuration release gates

Baseline: main cb1fead. Keep SEO PR #19 separate. No production merge, promotion, redeploy, credential rotation, or paid resource without owner approval.

## Verified 30 December 2026

- Vercel project settings show Node 26.x, but the preview build explicitly uses package.json engines Node 24.x, matching CI. Retain the pin; optionally align the dashboard after approval.
- Upstash technovadaily-redis is active on Free, primary us-east-1, aligned with iad1. Shared credentials cover production, preview and development. Namespaces are logical, not access isolation.
- Production Kit key, form ID and newsletter flag exist; contact delivery requires RESEND_API_KEY, CONTACT_FROM and CONTACT_TO, absent in Vercel metadata. Never invent these values. The contact action already fails closed when missing.
- The hardening preview branch has branch-scoped Redis URL/token noncredential sentinels and NEWSLETTER_ENABLED=0. This intentionally prevents Redis writes and uses hosted signup fallback. It is not a functional provider integration test or a fix for other preview branches. Do not submit the hosted form using real subscriber data during testing.

## Owner setup and verification

1. In Resend verify a sending domain and select the authorized editorial inbox and sender. Create a least-privilege sending key. Enter the real values directly in Vercel, first in Preview scoped to this branch (use a controlled inbox), then Production after approval. Never commit keys or paste them into chat.
2. Obtain an isolated Redis database or supported restricted credentials before enabling preview provider writes. No second paid database or production data copy without approval. Replace both branch-scoped sentinels with the isolated endpoint and sensitive token. Verify scope and ensure no production credential is exposed to unreviewed code. Keep the existing production database unchanged until a migration/rotation plan is approved. Separate development credentials too; namespaces alone are insufficient.
3. For approved production changes, preserve existing live credentials until a tested replacement is ready. Store the production Redis token as Sensitive and restrict it to Production; configure separate Preview and Development credentials first. Do not invalidate the old token until every consumer and rollback requirement has been checked. If rotating, remember the token currently also keys rate-limit identifier HMACs.
4. Test the preview contact form with an authorized controlled inbox: validation, accepted delivery, duplicate lock, rate limit and provider failure. Test direct newsletter signup only with isolated Kit form/key and controlled subscriber; verify confirmation and unsubscribe. Never log or persist credentials or personal data in test artifacts.
5. Require successful push and pull_request verification on the final reviewed SHA, inspect dependency audit findings (current CI reports but does not enforce npm audit), confirm Vercel preview READY and Node 24, then review the protected preview pages and noindex. PR #19 must separately pass its own final SHA gates. No production deployment before explicit approval.

## Release decision

NO-GO for complete contact/Redis integration until credentials, isolation, controlled provider tests and final CI are verified. A successful build alone is not evidence of delivery. Maintain the hosted newsletter fallback and existing production deployment.
