# Tasks

## Now
- [x] Resolve `#11`: document `AGENTS.md` / multi-agent stub coverage and add opt-in `--extra-stubs` (`grok`, `cursor`, `copilot`, `all`) to `sync.sh`
- [x] Resolve `#12` & `#14`: complete v1.8.0/v1.9.0 AEO standard (`Cache-Control` + middleware isolation, concrete XML + `/sitemap.md` examples, `astro-markdown-twin.ts`, `verify-sitemaps.mjs`, split checklist items, IndexNow adapter cleanup)
- [x] Refresh living docs (`CHANGELOG.md`, `CURRENT-STATUS.md`, `DECISIONS.md`, `PROJECT-CONTEXT.md`, `NEXT-ACTIONS.md`, `AEO-CHANGES.md`, `STACK.md`) and bump `VERSION` to `1.9.0`

## Next
- [ ] Sync consumer repos to `v1.9.0` via `bash .ai/framework/sync.sh --dry-run` then apply
- [ ] Align `vijayatechlabs/glint#25` with OpenStart v1.8.0/v1.9.0 (canonical HTML only in XML sitemaps; twin serving headers + `Cache-Control` + `/sitemap.md`)
- [ ] Wire `scripts/verify-sitemaps.mjs` into consumer site/blog `postbuild` gates

## Later
- [ ] Evaluate additional optional stub requests as new coding agents adopt distinct root instruction filenames
- [ ] Tag GitHub release `v1.9.0` if consumer repos want pinned `FRAMEWORK_REF=v1.9.0`

## Blocked
- (none)
