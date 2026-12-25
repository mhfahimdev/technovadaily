# Backup and restore

Sanity content: export the production dataset regularly
(`npx sanity dataset export production backup.tar.gz`) and store off-site;
retain daily 7 / weekly 4 / monthly 6. Restore into a new dataset first,
verify article/author/review counts and spot-check pages, then switch
`NEXT_PUBLIC_SANITY_DATASET`. Code: GitHub is the source of truth.
RPO target 24h, RTO target 1h — UNVERIFIED until a restore drill is run.
Never run destructive dataset imports against production without approval.
