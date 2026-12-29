# Next Actions

## Must do now
- [ ] After v1.11.1 is available, preview consumer updates with `bash .ai/framework/sync.sh --dry-run`. Review the changes before applying them.
- [ ] Install or update the project copy of `scripts/verify-sitemaps.mjs` separately. Select postbuild options per [AEO §8.2](../framework/aeo/AEO-FRAMEWORK.md#82-sitemap-standard).

## Should do next
- [ ] Update `vijayatechlabs/glint#25` so Glint implements twin serving headers (`Content-Type`, `Cache-Control`, canonical `Link`, `X-Robots-Tag`) without inserting `.md` twins into SEO XML sitemaps (per OpenStart v1.8.0/v1.9.0)
- [ ] Pilot full paired OpenStart site + Glint blog workflow (content handoff + shared AEO bar + flat 1-level XML sitemaps)

## Later
- [ ] Keep twin-header table in sync whenever Glint updates `markdownTwinResponse`
- [ ] Consider a v1.11.1 tag for pinned upgrades after release approval.

## Questions to resolve
- None for the local verifier changes.
