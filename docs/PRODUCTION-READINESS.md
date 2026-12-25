# Production readiness

Verdict: CONDITIONAL GO. Site is live from `main`; this branch must merge
to `development`, then `development` to `main` only with owner approval.

Remaining before next production merge:
1. CI green on the feature branch head (exact commit).
2. Owner decision: enforce CSP (nonce middleware makes pages dynamic;
   hashing inline scripts is the alternative) after observing report-only.
3. Owner-approved CAPTCHA keys for contact form (optional but recommended).
4. Enable Dependabot alerts in repo Settings → Security (owner).
5. GitHub token with Pull Requests + Workflows scope to open PRs and push
   workflow changes: add Lighthouse budgets/artifacts, concurrency already
   present via timeouts/permissions; keep audit gate.
6. Search Console verification + sitemap submission (owner account).
7. Sanity dataset export backup schedule (see BACKUP-RESTORE.md).

Rollback: Vercel → Deployments → previous production deployment → Promote.
Target under 10 minutes. Content rollback via Sanity document history.
