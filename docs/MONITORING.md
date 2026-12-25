# Monitoring

`/api/health` returns `{status:"ok"}` (no-store) for uptime checks.
Vercel Analytics/Speed Insights are consent-gated. No error-tracking
service is configured (paid/owner decision). Recommended: uptime check on
`/` and `/api/health` every 5 minutes, alert on 5xx rate, weekly check of
GitHub Actions + Dependabot, monthly Search Console review. Targets
(99.9% availability, <0.5% server errors) are objectives, not measured.
