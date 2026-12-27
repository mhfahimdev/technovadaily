# TechNovaDaily Weekly — setup and release checklist

The direct signup is disabled by default. The existing hosted link remains available. The Redis and rate-limiting SDKs use the existing Upstash database; no additional database or email provider is required.

## Kit setup (account owner)
1. Open https://app.kit.com/ and choose Grow → Landing Pages & Forms. Verify the hosted signup URL in an ordinary browser. Create/select a dedicated newsletter form.
2. Enable the confirmation/incentive email; disable auto-confirm. Copy the numeric form ID. Verify sender domain and mailing address in Kit.
3. Create an eligible V4 API key with subscriber-write access. Never paste secrets into GitHub or chat. In Vercel Preview only set KIT_API_KEY, KIT_FORM_ID, existing UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN, then NEWSLETTER_ENABLED=1. Redeploy preview. The server creates new subscribers inactive before attaching them to the form: https://help.kit.com/en/articles/2971364-the-all-important-double-opt-in.
4. Use an owner-controlled email: submit, verify Unconfirmed in Kit, receive incentive email, click confirmation, verify Confirmed. Repeat signup and verify no duplicate; test malformed input, consent, rate limits, failure and unsubscribe. Check cancelled/bounced contacts are not reactivated. Test mobile and desktop. Keep direct signup disabled until all pass. Never run live sends in CI.
5. In Kit create the welcome email sequence triggered by the confirmed newsletter signup; verify it does not send before confirmation. Suggested subject: Welcome to TechNovaDaily Weekly. Body: Thanks for joining! Each week, get curated AI news, technology insights, gadget reviews and useful AI tools. Explore https://technovadaily.vercel.app/ and manage your subscription using the footer links. Include Kit's required unsubscribe and mailing-address footer.

## Weekly editorial workflow
Every Monday prepare a draft from published Sanity articles (no drafts/future articles). Select 3–5 articles, add headline, summary and canonical link, and preview in Kit. Create a draft broadcast and have an editor approve content, recipients and delivery time. Schedule in Kit for Monday 08:00 Asia/Riyadh if appropriate for the audience. Never send automatically until owner approval and verified subscriber handling. Sanity-to-Kit automated draft generation is a subsequent development task, not enabled by this change.

## Analytics and rollback
Track confirmed subscriptions, delivery, clicks, unsubscribes and bounces in Kit. Website newsletter_click tracks hosted-link clicks only; do not interpret as signup completion. Verify dashboards with test data and consent settings. To roll back set NEWSLETTER_ENABLED=0 and redeploy; hosted link remains. Do not promote until CI and live preview tests pass.

## Redis SDK
The server-only `lib/redis.ts` lazily initializes the official Upstash Redis client and uses sliding 10-minute windows: five attempts per IP, two per newsletter email and three per contact email. Keys are HMAC-hashed and namespaced per deployment environment and endpoint. Redis errors and fail-open timeout responses block sending. Contact duplicate locks retain their 60-second TTL. CI uses mocks; verify real limits and recovery with controlled preview addresses before promoting.
