# Next Actions

## Must do now
- [ ] In consumer site/app repos: run `bash .ai/framework/sync.sh --dry-run`, review diff, then apply `v1.9.0` (pass `--extra-stubs=grok,cursor,copilot` where teams use those tools)
- [ ] Wire `postbuild` sitemap verification (`.ai/examples/verify-sitemaps.mjs`) in active marketing/blog properties

## Should do next
- [ ] Update `vijayatechlabs/glint#25` so Glint implements twin serving headers (`Content-Type`, `Cache-Control`, canonical `Link`, `X-Robots-Tag`) without inserting `.md` twins into SEO XML sitemaps (per OpenStart v1.8.0/v1.9.0)
- [ ] Pilot full paired OpenStart site + Glint blog workflow (content handoff + shared AEO bar + flat 1-level XML sitemaps)

## Later
- [ ] Keep twin-header table in sync whenever Glint updates `markdownTwinResponse`
- [ ] Publish git tag `v1.9.0` when ready for pinned consumer upgrades (`FRAMEWORK_REF=v1.9.0`)

## Questions to resolve
- None blocking v1.9.0
