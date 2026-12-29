# Current Status

## Current phase

Framework **v1.11.1** (2026-12-29). The local changes address the v1.11.0 review. Publication and consumer rollout remain pending.

Version 1.10.1 records the installed template hashes under `.ai/stub-versions/`. Sync preserves differing legacy files for review. — 2026-12-26

## What is done
- v1.4.0 twin-header / Dualmark-free standard + OpenStart ↔ Glint pairing
- v1.5.0 P0/P1 visibility (`aeo-p0-visibility.md`: paired checklist, money-page pattern, retrieval-first robots, Bing WT, CF Markdown for Agents)
- v1.6.0 Agent Runtime Stack standard (`AGENT-RUNTIME-STACK.md`, `AGENT-GUIDE.md` §3.6, `DOC-RULES.md`) + write-approval guardrails
- v1.7.0 Open Graph & social link preview standard (`AEO-FRAMEWORK.md` §8.6, `openGraphMetadata` in `nextjs-seo.ts`)
- v1.8.0 Flat 1-level canonical XML sitemap invariant & removal of `.md` twins from SEO XML sitemaps (`#14`)
- v1.9.0 Optional agent stubs (`sync.sh --extra-stubs=grok,cursor,copilot|all`) + `AGENTS.md` tool-coverage docs (`#11`); concrete XML/sitemap.md examples, `Cache-Control` + middleware isolation, Astro twin reference (`astro-markdown-twin.ts`), `postbuild` sitemap verifier (`verify-sitemaps.mjs`), split twin checklist items, and IndexNow adapter alignment (`#12`, `#14`)

- v1.10.0 Ecosystem execution standards (`AEO-FRAMEWORK.md` §13 + Signal integration templates in `.ai/framework/aeo/templates/`)
- v1.10.1 Template-hash sync baseline in `sync.sh` preserving custom agent instructions
- v1.11.0 First-hand proof & practitioner attribution gate, comparison/alternative page blueprints (`.ai/framework/templates/pages/`), and `verify-sitemaps.mjs` static HTML duplicate-`<title>` + reachability checks (`aeo-hygiene-and-page-blueprints.md`)
- v1.11.1 Strict HTML coverage, sitemap indexability, correct relative links, commercial attribution and permanent tests. See the [updated plan](plans/aeo-hygiene-and-page-blueprints.md).

## What is in progress
- None

## What is blocked
- None

## Latest update
- Date: 2026-12-29
- Resolved all five follow-up verifier findings (inferred origin checks, XML entity decoding in `<loc>`, named HTML title entities, `<base href>` fragment links, and `<iframe>` fallback exclusion) while keeping the verifier dependency-free.
- All 29 regression tests pass with `node --test`. Shell syntax, Node syntax, version and whitespace checks pass.
- A clean local sync copies both templates. The separate installation and update procedure preserves local verifier edits.
- Use a preview or live crawl for SSR routes. Automatic checks report missing static files. Explicit checks fail when required files are absent.
