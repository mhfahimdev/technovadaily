# Incident response

1. Confirm scope: homepage, article, search, contact, Studio.
2. Check Vercel deployment status and GitHub Actions for the live commit.
3. If a deploy caused it, promote the previous production deployment.
4. If CMS content caused it, unpublish/correct in Studio; allow 300s ISR.
5. If contact fails, check Resend/Upstash env presence (never paste keys).
6. Record timeline, root cause and follow-up in the audit register.
