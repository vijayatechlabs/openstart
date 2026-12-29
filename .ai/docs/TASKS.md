# Tasks

## Now
- [x] Correct verifier results for mixed origins, XML escapes, named title entities, fragment links with a base URL and iframe content. Add regression tests. — 2026-12-29
- [x] Address the v1.11.0 review findings in v1.11.1. Add permanent XML and HTML regression tests. Clarify attribution and verifier installation. — 2026-12-29
- [x] Execute `.ai/docs/plans/aeo-hygiene-and-page-blueprints.md` (v1.11.0): proof/attribution gate, `.ai/framework/templates/pages/` comparison & alternative blueprints, and `verify-sitemaps.mjs` static HTML `<title>` + reachability checks — 2026-12-29
- [x] Preserve custom agent instructions during sync. — 2026-12-26
- [x] Resolve `#11`: document `AGENTS.md` / multi-agent stub coverage and add opt-in `--extra-stubs` (`grok`, `cursor`, `copilot`, `all`) to `sync.sh`
- [x] Resolve `#12` & `#14`: complete v1.8.0/v1.9.0 AEO standard (`Cache-Control` + middleware isolation, concrete XML + `/sitemap.md` examples, `astro-markdown-twin.ts`, `verify-sitemaps.mjs`, split checklist items, IndexNow adapter cleanup)
- [x] Refresh living docs (`CHANGELOG.md`, `CURRENT-STATUS.md`, `DECISIONS.md`, `PROJECT-CONTEXT.md`, `NEXT-ACTIONS.md`, `AEO-CHANGES.md`, `STACK.md`) and bump `VERSION` to `1.9.0`

## Next
- [ ] Preview consumer updates once v1.11.1 is available. Review the changes before applying them.
- [ ] Align `vijayatechlabs/glint#25` with OpenStart v1.8.0/v1.9.0 (canonical HTML only in XML sitemaps; twin serving headers + `Cache-Control` + `/sitemap.md`)
- [ ] Install or update `scripts/verify-sitemaps.mjs` separately from sync. Configure postbuild checks for each site's rendering mode.

## Later
- [ ] Evaluate additional optional stub requests as new coding agents adopt distinct root instruction filenames
- [ ] Consider a v1.11.1 tag for pinned upgrades after release approval.

## Blocked
- (none)
