# Security

Headers: nosniff, Referrer-Policy strict-origin, X-Frame-Options DENY,
HSTS (preload — confirm all subdomains HTTPS before preload submission),
COOP/CORP same-origin, Permissions-Policy (camera/mic/geolocation/payment/
usb/interest-cohort off), CSP report-only with reconciled allowlist
(Sanity CDN, GA + region1, Vercel Speed Insights vitals).
CSP enforcement is pending: inline theme/GA scripts need nonces or hashes;
`unsafe-inline` remains until then. Do not enforce blindly.

Contact: server validation, length caps, control-character rejection,
honeypot, Upstash rate limits (5/IP, 3/email per 10 min), hashed keys,
fail-closed without env or trusted IP in production, generic errors.
No CAPTCHA yet (owner keys required). Secrets are server-only; never commit
`.env*` values. Dependency policy: CI fails on high prod advisories
(`npm audit --omit=dev --audit-level=high`); exceptions must be documented
here with an expiry date. None currently recorded; local audit UNVERIFIED
(registry 403 in the audit environment).
